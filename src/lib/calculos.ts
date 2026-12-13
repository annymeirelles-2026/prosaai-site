/**
 * Fórmulas do painel de retorno. Tudo aqui é estimativa: os números de entrada vêm do visitante
 * e as suposições têm valores iniciais ajustáveis (ver a documentação, seção "Fórmulas do painel").
 */

export interface Entradas {
  /** Contatos novos que chegam pelo WhatsApp por mês */
  contatosMes: number
  /** Tempo médio que o negócio leva hoje para responder, em minutos */
  tempoRespostaMin: number
  /** Valor médio de uma venda ou serviço, em reais */
  ticketMedio: number
  /** Quanto custa uma hora de trabalho de quem atende, em reais */
  custoHora: number
}

export interface Suposicoes {
  /** Minutos de trabalho de uma pessoa em cada conversa */
  minutosPorConversa: number
  /** Parte das conversas que o agente resolve sem chamar uma pessoa (0 a 1) */
  resolvidasPeloAgente: number
  /** Parte das conversas respondidas que viram venda (0 a 1), igual nos dois cenários */
  taxaFechamento: number
  /** Parte máxima dos contatos que desiste quando a espera é muito longa (0 a 1) */
  perdaMaxima: number
  /** Tempo de espera, em minutos, em que já se perdeu metade da perda máxima */
  tempoMeiaPerdaMin: number
  /** Tempo de resposta do agente, em minutos */
  tempoAgenteMin: number
  /** Mensalidade do agente, em reais (valor de exemplo) */
  mensalidade: number
  /** Valor único de implantação, em reais (valor de exemplo) */
  implantacao: number
}

export const ENTRADAS_INICIAIS: Entradas = {
  contatosMes: 300,
  tempoRespostaMin: 120,
  ticketMedio: 150,
  custoHora: 25,
}

export const SUPOSICOES_INICIAIS: Suposicoes = {
  minutosPorConversa: 8,
  resolvidasPeloAgente: 0.6,
  taxaFechamento: 0.2,
  perdaMaxima: 0.3,
  tempoMeiaPerdaMin: 60,
  tempoAgenteMin: 1,
  mensalidade: 400,
  implantacao: 800,
}

/** Parte dos contatos perdidos por esperar t minutos: perdaMaxima × t / (t + tempoMeiaPerda). */
export function perdaPorEspera(t: number, s: Pick<Suposicoes, 'perdaMaxima' | 'tempoMeiaPerdaMin'>): number {
  if (t <= 0) return 0
  return s.perdaMaxima * (t / (t + s.tempoMeiaPerdaMin))
}

export interface Cenario {
  perda: number
  contatosPerdidos: number
  conversasAtendidas: number
  vendas: number
  receita: number
  horasEquipe: number
  custoEquipe: number
  custoAgente: number
  custoTotal: number
  /** receita das conversas menos custo do atendimento */
  resultado: number
}

export interface Resultado {
  manual: Cenario
  agente: Cenario
  horasLiberadas: number
  /** custo do atendimento manual menos o custo com agente (pode ser negativo) */
  economiaMensal: number
  receitaRecuperada: number
  ganhoMensal: number
  /** mês em que o acumulado com agente passa o manual; null se não passar em 12 meses */
  mesRetorno: number | null
}

function limitar(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Number.isFinite(v) ? v : min))
}

/** Troca valores vazios ou inválidos (ex.: campo apagado no meio da digitação) pelos iniciais. */
function sanear<T extends object>(v: T, padrao: T): T {
  const saida = { ...v }
  for (const k of Object.keys(padrao) as (keyof T)[]) {
    const n = saida[k] as unknown as number
    if (!Number.isFinite(n) || n < 0) saida[k] = padrao[k]
  }
  return saida
}

export function calcular(eEntrada: Entradas, sEntrada: Suposicoes): Resultado {
  const e = sanear(eEntrada, ENTRADAS_INICIAIS)
  const s = sanear(sEntrada, SUPOSICOES_INICIAIS)
  const M = Math.max(0, e.contatosMes)
  const minConv = Math.max(0, s.minutosPorConversa)
  const a = limitar(s.resolvidasPeloAgente, 0, 1)
  const f = limitar(s.taxaFechamento, 0, 1)

  const montar = (tempo: number, parteComPessoa: number, mensalidade: number): Cenario => {
    const perda = perdaPorEspera(tempo, s)
    const contatosPerdidos = M * perda
    const conversasAtendidas = M - contatosPerdidos
    const vendas = conversasAtendidas * f
    const receita = vendas * e.ticketMedio
    const horasEquipe = (M * parteComPessoa * minConv) / 60
    const custoEquipe = horasEquipe * e.custoHora
    const custoTotal = custoEquipe + mensalidade
    return {
      perda, contatosPerdidos, conversasAtendidas, vendas, receita,
      horasEquipe, custoEquipe, custoAgente: mensalidade, custoTotal,
      resultado: receita - custoTotal,
    }
  }

  const manual = montar(e.tempoRespostaMin, 1, 0)
  const agente = montar(s.tempoAgenteMin, 1 - a, s.mensalidade)

  const economiaMensal = manual.custoTotal - agente.custoTotal
  const receitaRecuperada = agente.receita - manual.receita
  const ganhoMensal = agente.resultado - manual.resultado

  let mesRetorno: number | null = null
  for (const p of projetar({ manual, agente }, s.implantacao, 12)) {
    if (p.agente >= p.manual) { mesRetorno = p.mes; break }
  }

  return {
    manual, agente,
    horasLiberadas: manual.horasEquipe - agente.horasEquipe,
    economiaMensal, receitaRecuperada, ganhoMensal, mesRetorno,
  }
}

export interface PontoProjecao { mes: number; manual: number; agente: number }

/** Resultado acumulado (receita das conversas − custo do atendimento) mês a mês. A implantação entra no mês 1. */
export function projetar(r: Pick<Resultado, 'manual' | 'agente'>, implantacao: number, meses: number): PontoProjecao[] {
  const pontos: PontoProjecao[] = []
  for (let mes = 1; mes <= meses; mes++) {
    pontos.push({
      mes,
      manual: r.manual.resultado * mes,
      agente: r.agente.resultado * mes - implantacao,
    })
  }
  return pontos
}
