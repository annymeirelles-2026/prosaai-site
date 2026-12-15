import { foraDoExpediente, relatorioExemplo as r } from '../dados/relatorio'
import { decimal, numero, porcento } from '../lib/formatar'
import { Secao } from './comum/Secao'

export function RelatorioMes() {
  const fora = foraDoExpediente(r.porHora, r.expediente)
  const maior = Math.max(...r.porHora)
  const resolvidas = r.conversas - r.passadasParaVoce
  const horasPoupadas = (resolvidas * r.minutosPorConversa) / 60

  const indicadores = [
    { valor: numero(r.conversas), rotulo: 'conversas atendidas' },
    { valor: numero(fora), rotulo: `chegaram com a recepção fechada (${porcento(fora / r.conversas)})` },
    { valor: `${numero(horasPoupadas)} h`, rotulo: 'que ninguém da equipe precisou gastar respondendo' },
    { valor: decimal(r.notaMedia), rotulo: `de nota média, em ${r.respostasPesquisa} respostas de quem aceitou a pesquisa` },
  ]

  return (
    <Secao
      id="relatorio"
      fundo="noite"
      chamada={{ pergunta: 'Quer receber um relatório assim todo mês?', origem: 'relatorio' }}
      titulo="Todo mês, você vê o que o seu WhatsApp fez sem você."
      texto={<p>Um relatório simples: quantas conversas foram atendidas, quantas chegaram fora do horário, o que mais perguntaram, o que passou para você e o que os clientes acharam.</p>}
    >
      <figure className="rounded-cartao bg-linho p-5 text-grafite shadow-[0_40px_80px_-40px_rgb(0_0_0/0.7)] sm:p-8">
        <figcaption className="mb-8 flex flex-wrap items-baseline justify-between gap-2 border-b border-borda pb-5">
          <span className="text-titulo-3 font-bold text-petroleo-escuro">{r.negocio} · relatório de {r.periodo}</span>
          <span className="rounded-full bg-terracota-claro px-3 py-1 text-sm font-semibold text-terracota-texto">Exemplo com números inventados</span>
        </figcaption>

        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {indicadores.map((i) => (
            <div key={i.rotulo}>
              <dt className="sr-only">{i.rotulo}</dt>
              <dd className="text-[2.6rem] font-extrabold leading-none tracking-tight text-petroleo-escuro">{i.valor}</dd>
              <dd className="mt-2 text-sm text-grafite-suave">{i.rotulo}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            <p className="mb-1 font-semibold text-grafite">Conversas por hora do dia</p>
            <p className="mb-4 text-sm text-grafite-suave"><span className="inline-block size-2.5 rounded-sm bg-terracota align-middle" /> fora do horário da recepção ({r.expediente[0]}h às {r.expediente[1]}h) <span className="ml-3 inline-block size-2.5 rounded-sm bg-petroleo align-middle" /> no horário</p>
            <div className="flex h-44 items-end gap-[3px]" role="img" aria-label={`Barras por hora: ${fora} das ${r.conversas} conversas chegaram antes das ${r.expediente[0]}h ou depois das ${r.expediente[1]}h. O pico é às 20h.`}>
              {r.porHora.map((n, h) => {
                const foraH = h < r.expediente[0] || h >= r.expediente[1]
                return <div key={h} title={`${h}h: ${n} conversas`} className={`flex-1 rounded-t-[3px] ${foraH ? 'bg-terracota' : 'bg-petroleo'}`} style={{ height: `${(n / maior) * 100}%` }} />
              })}
            </div>
            <div className="mt-2 flex justify-between text-xs text-cinza-linha" aria-hidden>
              {['0h', '6h', '12h', '18h', '23h'].map((h) => <span key={h}>{h}</span>)}
            </div>
          </div>

          <div>
            <p className="mb-4 font-semibold text-grafite">O que mais perguntaram</p>
            <ul className="space-y-3">
              {r.maisPerguntado.map((m) => (
                <li key={m.assunto}>
                  <div className="flex justify-between text-sm"><span>{m.assunto}</span><span className="text-grafite-suave">{porcento(m.parte)}</span></div>
                  <div className="mt-1 h-2 rounded-full bg-areia"><div className="h-2 rounded-full bg-petroleo" style={{ width: `${(m.parte / r.maisPerguntado[0].parte) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-grafite-suave">
              {numero(r.passadasParaVoce)} conversas passaram para a equipe (pagamento, pedido especial, reclamação) e {numero(r.reservasIniciadas)} reservas foram iniciadas pela Romana.
            </p>
          </div>
        </div>
      </figure>
      <p className="mt-6 max-w-[70ch] text-sm text-areia/70">As horas poupadas são uma estimativa: conversas resolvidas sem a equipe vezes {r.minutosPorConversa} minutos por conversa.</p>
    </Secao>
  )
}
