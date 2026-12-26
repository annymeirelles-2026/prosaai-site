import { Globe, Lock, MessageCircle, ShieldCheck } from 'lucide-react'
import { config } from '../config'
import { numeroBonito } from '../lib/numero'
import { Secao } from './comum/Secao'

/** Como saber que é a Prosa Aí de verdade: os canais oficiais, para ninguém cair em golpe. */
export function Confianca() {
  const itens = [
    { icone: Globe, titulo: 'Site oficial', valor: 'prosaai.app.br', texto: 'Com cadeado de conexão segura. Desconfie de endereços parecidos.' },
    { icone: MessageCircle, titulo: 'WhatsApp oficial da Romana', valor: numeroBonito(config.whatsappNumero), texto: 'Todos os botões deste site abrem só este número, no próprio WhatsApp.' },
    { icone: ShieldCheck, titulo: 'Redes oficiais', valor: '@prosa_ai e @prosaaibr', texto: 'Instagram e YouTube, com os links no rodapé desta página.' },
    { icone: Lock, titulo: 'O que nunca pedimos', valor: 'Senha, código ou cartão', texto: 'Nem por mensagem, nem por link. Se pedirem em nosso nome, não somos nós.' },
  ]
  return (
    <Secao id="canais-oficiais" fundo="linho" rotulo="sem golpe" titulo="Como saber que é a Prosa Aí de verdade." texto={<p>Antes de clicar, confira. Estes são os únicos canais da Prosa Aí.</p>}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {itens.map(({ icone: Icone, titulo, valor, texto }) => (
          <li key={titulo} className="rounded-cartao border border-borda bg-white p-6 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgb(10_92_142/0.45)]">
            <span className="grid size-11 place-items-center rounded-xl bg-petroleo-claro text-petroleo"><Icone aria-hidden className="size-5" /></span>
            <p className="mt-4 text-sm font-semibold text-grafite-suave">{titulo}</p>
            <p className="mt-1 text-lg font-bold text-petroleo-escuro">{valor}</p>
            <p className="mt-2 text-grafite-suave">{texto}</p>
          </li>
        ))}
      </ul>
    </Secao>
  )
}
