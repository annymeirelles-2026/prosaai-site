import { Mail, MessageCircle } from 'lucide-react'
import { useDiagnostico } from '../contexto/Diagnostico'
import { contato } from '../lib/contato'
import { MENSAGEM_PADRAO, mensagemDiagnostico } from '../lib/whatsapp'
import { Botao, BotaoLink } from './comum/Botao'

export function ChamadaFinal() {
  const { entradas, resultado, usado } = useDiagnostico()
  const link = contato(usado ? mensagemDiagnostico(entradas, resultado) : MENSAGEM_PADRAO)

  return (
    <section id="conversar" aria-labelledby="conversar-titulo" className="escuro bg-petroleo py-20 text-linho md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end">
        <div>
          <h2 id="conversar-titulo" className="text-titulo-2 font-bold">Tudo que você repete, a Romana pode fazer.</h2>
          <p className="mt-5 max-w-[56ch] text-destaque text-areia/85">
            A conversa começa por entender como você atende hoje: o que mais perguntam, o que só você pode responder e onde o tempo se perde.
            {usado && ' A mensagem já vai com os números que você simulou.'}
          </p>
        </div>
        {link ? (
          <BotaoLink href={link.href} target={link.canal === 'whatsapp' ? '_blank' : undefined} rel="noopener noreferrer" icone={link.canal === 'whatsapp' ? <MessageCircle aria-hidden className="size-5" /> : <Mail aria-hidden className="size-5" />}>
            {link.canal === 'whatsapp' ? 'Conversar no WhatsApp' : 'Escrever para a Prosa Aí'}
          </BotaoLink>
        ) : (
          <Botao disabled icone={<MessageCircle aria-hidden className="size-5" />}>Contato em breve</Botao>
        )}
      </div>
    </section>
  )
}
