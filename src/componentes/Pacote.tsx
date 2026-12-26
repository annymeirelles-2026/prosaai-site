import { BarChart3, CheckCircle2, GraduationCap, MessageCircle } from 'lucide-react'
import { AvatarRomana } from './comum/AvatarRomana'
import { BotaoContato } from './comum/BotaoContato'
import { Secao } from './comum/Secao'

const itens = [
  { icone: MessageCircle, titulo: 'Atendente no seu WhatsApp', texto: 'A Romana, com o jeito do seu negócio: responde, marca, confirma, lembra e chama você quando precisa de uma pessoa.' },
  { icone: BarChart3, titulo: 'Relatório todo mês', texto: 'Conversas atendidas, quantas chegaram fora do horário, o que mais perguntaram e a nota de quem respondeu a pesquisa.' },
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
    <Secao
      id="seu-agente"
      rotulo="seu agente de IA"
      titulo="Seu agente de IA no WhatsApp."
      texto={<p>Você é a recepção, o caixa e o atendimento ao mesmo tempo. A Romana assume o que se repete no WhatsApp e devolve para você o que precisa de você. Não é só um robô: é uma atendente virtual treinada com o jeito do seu negócio.</p>}
    >
      <div className="mb-8 flex flex-col items-center gap-5 overflow-hidden rounded-cartao bg-gradient-to-br from-noite via-noite-2 to-petroleo-escuro p-6 text-linho sm:flex-row sm:p-8">
        <div className="relative shrink-0">
          <AvatarRomana tamanho={120} className="ring-4 ring-turquesa/40" />
          <span aria-hidden className="ponto-online absolute bottom-2 right-2 size-4! ring-4 ring-noite" />
        </div>
        <div className="text-center sm:text-left">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-turquesa-claro/80">assistente virtual · Prosa Aí</p>
          <p className="mt-2 text-titulo-3 font-bold">Oi, eu sou a Romana.</p>
          <p className="mt-2 max-w-[56ch] text-areia/85">Atendo no WhatsApp do seu negócio com o seu jeito de falar. Respondo o que se repete, marco e lembro horários, e chamo você quando o assunto pede uma pessoa. E sempre aviso que sou inteligência artificial.</p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {itens.map(({ icone: Icone, titulo, texto }) => (
          <div key={titulo} className="group relative overflow-hidden rounded-cartao border border-borda bg-white p-6 shadow-[0_1px_2px_rgb(4_29_51/0.04)] transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgb(10_92_142/0.45)]">
            <div aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full bg-gradient-to-br from-turquesa/20 to-petroleo/5 transition-transform duration-300 group-hover:scale-110" />
            <span className="relative grid size-12 place-items-center rounded-xl bg-gradient-to-br from-petroleo to-noite text-linho shadow-[0_8px_20px_-8px_rgb(10_92_142/0.7)]"><Icone aria-hidden className="size-6" /></span>
            <h3 className="relative mt-5 text-titulo-3 font-bold text-petroleo-escuro">{titulo}</h3>
            <p className="relative mt-2 text-grafite-suave">{texto}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 flex items-center gap-3">
        <AvatarRomana tamanho={44} />
        <h3 className="text-titulo-3 font-bold text-petroleo-escuro">Como o seu agente entra no ar</h3>
      </div>
      <ol className="relative mt-8 grid gap-8 md:grid-cols-4 md:gap-6">
        <span aria-hidden className="absolute left-5 top-5 hidden h-0.5 w-[calc(100%-2.5rem)] bg-gradient-to-r from-turquesa via-petroleo to-terracota md:block" />
        {passos.map((p, i) => (
          <li key={p.titulo} className="relative flex gap-4 md:block">
            <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-noite font-mono text-sm font-bold text-turquesa ring-4 ring-linho">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <p className="font-semibold text-grafite md:mt-4">{p.titulo}</p>
              <p className="mt-1 text-grafite-suave">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>

      <div data-chamada className="mt-14 grid gap-8 rounded-cartao bg-gradient-to-br from-noite to-petroleo-escuro p-6 text-linho sm:p-8 md:grid-cols-[minmax(0,1.3fr)_auto] md:items-center">
        <ul className="grid gap-3 sm:grid-cols-2">
          {garantias.map((g) => (
            <li key={g} className="flex gap-2"><CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-turquesa" />{g}</li>
          ))}
        </ul>
        <BotaoContato origem="pacote" className="w-full md:w-auto" />
      </div>
    </Secao>
  )
}
