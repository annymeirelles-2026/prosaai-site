import { FotoRomana } from '../comum/BotaoContato'
import { ChevronDown, Download, Info, Mail, MessageCircle, RotateCcw } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { useDiagnostico } from '../../contexto/Diagnostico'
import { baixarCsv, montarCsv } from '../../lib/csv'
import { numero, reais, tempo } from '../../lib/formatar'
import { contato } from '../../lib/contato'
import { comOrigem, mensagemDiagnostico } from '../../lib/whatsapp'
import { Botao, BotaoLink } from '../comum/Botao'
import { Secao } from '../comum/Secao'
import { CampoSuposicao } from './CampoSuposicao'
import { ControleDeslizante } from './ControleDeslizante'
import { Indicadores } from './Indicadores'
import { TabelaComparativa } from './TabelaComparativa'

// O gráfico (Recharts) só baixa quando a seção é renderizada; o topo da página fica leve.
const GraficoProjecao = lazy(() => import('./GraficoProjecao'))

const TEMPOS = [1, 5, 10, 15, 30, 45, 60, 90, 120, 180, 240, 360, 480, 720, 1440]

function CarregandoGrafico() {
  return (
    <div className="grid h-[23rem] place-items-center rounded-cartao border border-borda bg-white" role="status">
      <span className="flex items-center gap-2 text-grafite-suave"><span className="size-4 animate-spin rounded-full border-2 border-petroleo border-t-transparent" aria-hidden />Carregando o gráfico…</span>
    </div>
  )
}

export function PainelRetorno() {
  const { entradas: e, suposicoes: s, resultado: r, mudarEntrada, mudarSuposicao, restaurarSuposicoes } = useDiagnostico()
  const [baixando, setBaixando] = useState(false)
  // O gráfico só monta no navegador: na pré-renderização fica o aviso de carregando
  const [noNavegador, setNoNavegador] = useState(false)
  useEffect(() => setNoNavegador(true), [])
  const link = contato(comOrigem(mensagemDiagnostico(e, r), 'painel'))

  const exportar = () => {
    setBaixando(true)
    baixarCsv(montarCsv(e, s, r))
    setTimeout(() => setBaixando(false), 600)
  }

  return (
    <Secao
      id="painel"
      fundo="areia"
      titulo="Quanto a demora para responder custa ao seu negócio?"
      texto={<p>Mexa nos quatro controles com os números do seu negócio. Os resultados mudam na hora. Tudo é calculado no seu navegador e nada do que você digita sai daqui.</p>}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[22rem_1fr]">
        {/* Entradas */}
        <div className="space-y-6 rounded-cartao border border-borda bg-white p-5 shadow-[0_1px_2px_rgb(30_36_43/0.06)] sm:p-6 lg:sticky lg:top-24 lg:self-start">
          <p className="text-titulo-3 font-bold text-petroleo-escuro">Seus números</p>
          <ControleDeslizante rotulo="Contatos novos por mês" ajuda="Mensagens de pessoas interessadas no WhatsApp." valor={e.contatosMes} min={20} max={3000} passo={10} formatar={numero} aoMudar={(v) => mudarEntrada('contatosMes', v)} />
          <ControleDeslizante rotulo="Tempo médio de resposta hoje" ajuda="Quanto alguém espera, em média, até a primeira resposta." valor={e.tempoRespostaMin} passos={TEMPOS} formatar={tempo} aoMudar={(v) => mudarEntrada('tempoRespostaMin', v)} />
          <ControleDeslizante rotulo="Valor médio da venda" ajuda="Quanto entra, em média, por serviço ou compra." valor={e.ticketMedio} min={10} max={3000} passo={10} formatar={reais} aoMudar={(v) => mudarEntrada('ticketMedio', v)} />
          <ControleDeslizante rotulo="Custo da hora de quem atende" ajuda="Salário e encargos divididos pelas horas, ou o valor da sua própria hora." valor={e.custoHora} min={5} max={200} passo={1} formatar={reais} aoMudar={(v) => mudarEntrada('custoHora', v)} />
          <p className="flex gap-2 rounded-lg bg-areia p-3 text-legenda text-grafite-suave"><Info aria-hidden className="mt-0.5 size-4 shrink-0 text-petroleo" />Os valores iniciais são só um ponto de partida, não dados de um negócio real.</p>
        </div>

        {/* Saídas */}
        <div className="space-y-6">
          <Indicadores r={r} />
          <p className="rounded-cartao border-l-4 border-terracota bg-linho px-5 py-4 text-grafite-suave">
            Para comparar: uma pessoa a mais só para responder mensagens custa pelo menos <strong className="text-grafite">R$ 1.621 por mês</strong> de salário em 2026, antes de encargos e benefícios (<a className="text-petroleo underline underline-offset-2 hover:text-petroleo-escuro" href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12797.htm" target="_blank" rel="noopener noreferrer">Decreto 12.797/2025</a>).
          </p>
          {noNavegador ? (
            <Suspense fallback={<CarregandoGrafico />}>
              <GraficoProjecao r={r} implantacao={s.implantacao} />
            </Suspense>
          ) : <CarregandoGrafico />}
          <TabelaComparativa r={r} tempoManual={e.tempoRespostaMin} tempoAgente={s.tempoAgenteMin} />

          <div className="flex flex-wrap gap-3">
            <Botao variante="secundario" carregando={baixando} onClick={exportar} icone={<Download aria-hidden className="size-5" />}>Baixar diagnóstico (.csv)</Botao>
            {link ? (
              <BotaoLink href={link.href} target={link.canal === 'whatsapp' ? '_blank' : undefined} rel="noopener noreferrer" icone={link.canal === 'whatsapp' ? <FotoRomana /> : <Mail aria-hidden className="size-5" />}>
                {link.canal === 'whatsapp' ? 'Enviar o resumo pelo WhatsApp' : 'Enviar o resumo por e-mail'}
              </BotaoLink>
            ) : (
              <Botao disabled icone={<MessageCircle aria-hidden className="size-5" />}>Contato em breve</Botao>
            )}
          </div>
          <p className="text-legenda text-grafite-suave">O arquivo é gerado no seu navegador. O botão de envio só abre uma mensagem pronta com os seus números, e você decide se envia.</p>

          {/* Suposições */}
          <details className="group rounded-cartao border border-borda bg-white shadow-[0_1px_2px_rgb(30_36_43/0.06)]">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 font-semibold text-petroleo-escuro hover:bg-linho [&::-webkit-details-marker]:hidden">
              <span>Ver e ajustar as suposições do cálculo</span>
              <ChevronDown aria-hidden className="size-5 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="border-t border-borda p-5">
              <p className="mb-4 text-grafite-suave">
                Estes números não vêm de pesquisa sobre o seu negócio: são suposições para você trocar. Estudos sobre contatos feitos pela internet mostram que a maioria das empresas demora a responder (<a className="text-petroleo underline underline-offset-2 hover:text-petroleo-escuro" href="https://scholarsarchive.byu.edu/facpub/9711" target="_blank" rel="noopener noreferrer">Harvard Business Review, 2011</a>), mas quanto cada negócio perde com a espera muda muito. A curva de perda usada aqui é uma simplificação.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <CampoSuposicao rotulo="Minutos de equipe por conversa" explicacao="Tempo de uma pessoa para ler, responder e anotar cada conversa." valor={s.minutosPorConversa} unidade="min" min={1} max={60} passo={1} aoMudar={(v) => mudarSuposicao('minutosPorConversa', v)} />
                <CampoSuposicao rotulo="Conversas resolvidas pelo agente" explicacao="Parte das conversas que termina sem precisar de uma pessoa." valor={Math.round(s.resolvidasPeloAgente * 100)} unidade="%" min={0} max={100} passo={5} aoMudar={(v) => mudarSuposicao('resolvidasPeloAgente', v / 100)} />
                <CampoSuposicao rotulo="Taxa de fechamento" explicacao="Parte das conversas respondidas que vira venda. Igual nos dois cenários." valor={Math.round(s.taxaFechamento * 100)} unidade="%" min={0} max={100} passo={1} aoMudar={(v) => mudarSuposicao('taxaFechamento', v / 100)} />
                <CampoSuposicao rotulo="Perda máxima por demora" explicacao="Maior parte dos contatos que desiste quando a espera é muito longa." valor={Math.round(s.perdaMaxima * 100)} unidade="%" min={0} max={100} passo={1} aoMudar={(v) => mudarSuposicao('perdaMaxima', v / 100)} />
                <CampoSuposicao rotulo="Espera da meia perda" explicacao="Minutos de espera em que metade da perda máxima já aconteceu." valor={s.tempoMeiaPerdaMin} unidade="min" min={1} max={1440} passo={5} aoMudar={(v) => mudarSuposicao('tempoMeiaPerdaMin', v)} />
                <CampoSuposicao rotulo="Tempo de resposta do agente" explicacao="Quanto o agente leva para responder." valor={s.tempoAgenteMin} unidade="min" min={0} max={60} passo={1} aoMudar={(v) => mudarSuposicao('tempoAgenteMin', v)} />
                <CampoSuposicao rotulo="Mensalidade do agente (exemplo)" explicacao="Valor de exemplo para o cálculo, não é preço da Prosa Aí." valor={s.mensalidade} unidade="R$/mês" min={0} max={10000} passo={50} aoMudar={(v) => mudarSuposicao('mensalidade', v)} />
                <CampoSuposicao rotulo="Implantação (exemplo)" explicacao="Valor único de exemplo, cobrado no primeiro mês." valor={s.implantacao} unidade="R$" min={0} max={50000} passo={100} aoMudar={(v) => mudarSuposicao('implantacao', v)} />
              </div>
              <button type="button" onClick={restaurarSuposicoes} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold text-petroleo hover:bg-petroleo-claro active:bg-borda">
                <RotateCcw aria-hidden className="size-4" />Voltar às suposições iniciais
              </button>
            </div>
          </details>
        </div>
      </div>
    </Secao>
  )
}
