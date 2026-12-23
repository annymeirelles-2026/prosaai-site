import { Mail, MessageCircle } from 'lucide-react'
import { config } from '../../config'
import { useDiagnostico } from '../../contexto/Diagnostico'
import { contato } from '../../lib/contato'
import { comOrigem, MENSAGEM_ABERTA, MENSAGEM_PILOTO, mensagemDiagnostico, type Origem } from '../../lib/whatsapp'
import { Botao, BotaoLink } from './Botao'

/** Texto do pedido principal. Muda sozinho quando o piloto abrir (config.pilotoFechado = false). */
export const TEXTO_PEDIDO = config.pilotoFechado ? 'Quero conversar sobre o piloto' : 'Converse com a Romana'

/** Aviso curto sobre o contato de quem entra na lista de espera (LGPD: finalidade clara). */
export const AVISO_LISTA = 'Seu nome, o do seu negócio e o seu contato servem só para falarmos sobre a Prosa Aí. Não são repassados a ninguém e são apagados quando você pedir.'

interface Props {
  origem: Origem
  texto?: string
  variante?: 'principal' | 'secundario' | 'claro'
  className?: string
  /** Levar os números da calculadora quando o visitante já mexeu nela */
  comDiagnostico?: boolean
}

/** Foto pequena e redonda da Romana, no lugar do ícone de balão, nos botões que abrem o WhatsApp dela */
export function FotoRomana({ tamanho = 30 }: { tamanho?: number }) {
  return <img src="/romana.jpg" alt="" width={tamanho} height={tamanho} decoding="async" className="-my-1 -ml-2.5 shrink-0 rounded-full object-cover ring-2 ring-white/80" style={{ width: tamanho, height: tamanho }} />
}

/** Botão de contato único: WhatsApp quando houver número; senão, e-mail com a mesma mensagem pronta. */
export function BotaoContato({ origem, texto = TEXTO_PEDIDO, variante = 'principal', className, comDiagnostico = true }: Props) {
  const { entradas, resultado, usado } = useDiagnostico()
  const base = comDiagnostico && usado ? mensagemDiagnostico(entradas, resultado) : config.pilotoFechado ? MENSAGEM_PILOTO : MENSAGEM_ABERTA
  const link = contato(comOrigem(base, origem))
  if (!link) return <Botao disabled variante={variante} className={className} icone={<MessageCircle aria-hidden className="size-5" />}>Contato em breve</Botao>
  const whatsapp = link.canal === 'whatsapp'
  return (
    <BotaoLink
      href={link.href}
      variante={variante}
      className={className}
      target={whatsapp ? '_blank' : undefined}
      rel="noopener noreferrer"
      icone={whatsapp ? <FotoRomana /> : <Mail aria-hidden className="size-5" />}
    >
      {texto}
    </BotaoLink>
  )
}
