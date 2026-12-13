import type { Entradas, Resultado, Suposicoes } from './calculos'

/** Escapa um valor para CSV com ponto e vírgula (padrão do Excel em português). */
function celula(v: string | number): string {
  const texto = typeof v === 'number' ? v.toFixed(2).replace('.', ',') : v
  return /[;"\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto
}

export function montarCsv(e: Entradas, s: Suposicoes, r: Resultado, data = new Date()): string {
  const linhas: (string | number)[][] = [
    ['Diagnóstico Prosa Aí (estimativa)', data.toLocaleDateString('pt-BR')],
    ['Aviso', 'Estimativa feita com suposições ajustáveis. Não é promessa de resultado.'],
    [],
    ['Seus números', 'Valor'],
    ['Contatos por mês', e.contatosMes],
    ['Tempo médio de resposta hoje (min)', e.tempoRespostaMin],
    ['Valor médio da venda (R$)', e.ticketMedio],
    ['Custo da hora de quem atende (R$)', e.custoHora],
    [],
    ['Suposições usadas', 'Valor'],
    ['Minutos de equipe por conversa', s.minutosPorConversa],
    ['Conversas resolvidas pelo agente (%)', s.resolvidasPeloAgente * 100],
    ['Taxa de fechamento das conversas respondidas (%)', s.taxaFechamento * 100],
    ['Perda máxima por demora (%)', s.perdaMaxima * 100],
    ['Espera em que metade da perda máxima já aconteceu (min)', s.tempoMeiaPerdaMin],
    ['Tempo de resposta do agente (min)', s.tempoAgenteMin],
    ['Mensalidade do agente, exemplo (R$)', s.mensalidade],
    ['Implantação, exemplo (R$)', s.implantacao],
    [],
    ['Comparativo mensal', 'Atendimento manual', 'Com agente'],
    ['Contatos perdidos por demora', r.manual.contatosPerdidos, r.agente.contatosPerdidos],
    ['Vendas fechadas', r.manual.vendas, r.agente.vendas],
    ['Receita das conversas (R$)', r.manual.receita, r.agente.receita],
    ['Horas da equipe no atendimento', r.manual.horasEquipe, r.agente.horasEquipe],
    ['Custo do atendimento (R$)', r.manual.custoTotal, r.agente.custoTotal],
    ['Resultado: receita menos custo (R$)', r.manual.resultado, r.agente.resultado],
    [],
    ['Indicadores', 'Valor'],
    ['Horas liberadas por mês', r.horasLiberadas],
    ['Economia no custo do atendimento por mês (R$)', r.economiaMensal],
    ['Receita recuperada por responder na hora (R$/mês)', r.receitaRecuperada],
    ['Ganho mensal estimado (R$)', r.ganhoMensal],
    ['Mês em que a implantação se paga', r.mesRetorno ?? 'não se paga em 12 meses'],
  ]
  // ﻿ no começo faz o Excel reconhecer os acentos.
  return '﻿' + linhas.map((l) => l.map(celula).join(';')).join('\r\n')
}

/** Baixa o CSV no navegador. Nada sai do computador do visitante. */
export function baixarCsv(conteudo: string, nome = 'diagnostico-prosa-ai.csv') {
  const blob = new Blob([conteudo], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
