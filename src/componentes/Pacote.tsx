import { BarChart3, CheckCircle2, GraduationCap, MessageCircle, Wallet } from 'lucide-react'
import { BotaoContato } from './comum/BotaoContato'
import { Secao } from './comum/Secao'

const itens = [
  { icone: MessageCircle, titulo: 'Atendente no WhatsApp', texto: 'A Romana, com o jeito do seu negócio: responde, marca, confirma, lembra e chama você quando precisa de uma pessoa.' },
  { icone: BarChart3, titulo: 'Relatório todo mês', texto: 'Conversas atendidas, quantas chegaram fora do horário, o que mais perguntaram e a nota de quem respondeu a pesquisa.' },
  { icone: Wallet, titulo: 'Ferramentas financeiras', texto: 'Preço do serviço, caixa do mês e controle de clientes, para o atendimento virar lucro de verdade.' },
  { icone: GraduationCap, titulo: 'Treinamento de atendimento', texto: 'Um treino curto para você e sua equipe atenderem melhor os casos que a Romana passa para vocês.' },
]

const passos = [
  { titulo: 'Conversa de diagnóstico', texto: 'Entender o que mais perguntam, o que só você pode responder e onde o tempo se perde.' },
  { titulo: 'Base de respostas', texto: 'Serviços, preços, horários e regras do seu negócio, escritos com você.' },
  { titulo: 'Converse com a Romana', texto: 'Você conversa com a Romana antes de qualquer cliente e pede os ajustes.' },
  { titulo: 'No ar', texto: 'A Romana começa a atender, e o primeiro relatório chega no fim do mês.' },
]

const garantias = [
  'Você testa a Romana antes de qualquer cliente',
  'Nada vai ao ar sem o seu ok',
  'Você pode pausar a Romana quando quiser',
  'Pagamento e reclamação sempre com uma pessoa',
]

export function Pacote() {
  return (
    <Secao id="pacote" titulo="O que vem no pacote." texto={<p>Não é só um robô ligado no WhatsApp. É o atendimento organizado de ponta a ponta, para quem faz tudo sozinho ou com uma equipe pequena.</p>}>
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {itens.map(({ icone: Icone, titulo, texto }) => (
          <div key={titulo} className="flex gap-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-petroleo text-linho"><Icone aria-hidden className="size-6" /></span>
            <div>
              <h3 className="text-titulo-3 font-bold text-petroleo-escuro">{titulo}</h3>
              <p className="mt-2 text-grafite-suave">{texto}</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-20 text-titulo-3 font-bold text-petroleo-escuro">Como começa</h3>
      <ol className="mt-6 grid gap-6 border-t-2 border-petroleo pt-6 md:grid-cols-4">
        {passos.map((p, i) => (
          <li key={p.titulo}>
            <span className="text-sm font-bold text-terracota-texto">Passo {i + 1}</span>
            <p className="mt-1 font-semibold text-grafite">{p.titulo}</p>
            <p className="mt-1 text-grafite-suave">{p.texto}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-8 rounded-cartao border border-borda bg-white p-6 sm:p-8 md:grid-cols-[minmax(0,1.3fr)_auto] md:items-center">
        <ul className="grid gap-3 sm:grid-cols-2">
          {garantias.map((g) => (
            <li key={g} className="flex gap-2 text-grafite"><CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-petroleo" />{g}</li>
          ))}
        </ul>
        <BotaoContato origem="pacote" className="w-full md:w-auto" />
      </div>
    </Secao>
  )
}
