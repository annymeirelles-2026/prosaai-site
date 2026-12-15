import { config } from '../config'

/** Assunto do e-mail de contato: no piloto fechado, já diz que é diagnóstico e lista de espera. */
export const ASSUNTO_EMAIL = config.pilotoFechado ? 'Diagnóstico e lista de espera do piloto · Prosa Aí' : 'Contato pelo site da Prosa Aí'
import { linkWhatsApp } from './whatsapp'

export interface Contato { href: string; canal: 'whatsapp' | 'email' }

/** E-mail simples: algo@dominio.tld, sem espaços nem caracteres de cabeçalho. */
export function emailValido(email: string): string | null {
  const e = email.trim()
  return /^[^\s@<>()[\]\\,;:"?&=]+@[^\s@<>()[\]\\,;:"?&=]+\.[a-z]{2,}$/i.test(e) ? e : null
}

/**
 * Melhor caminho de contato: WhatsApp, se o número estiver configurado; senão, e-mail com a
 * mesma mensagem pronta. Nada é enviado pelo site: o visitante decide no próprio aplicativo.
 */
export function contato(mensagem: string, numero: string = config.whatsappNumero, email: string = config.email): Contato | null {
  const wa = linkWhatsApp(numero, mensagem)
  if (wa) return { href: wa, canal: 'whatsapp' }
  const e = emailValido(email)
  if (e) return { href: `mailto:${e}?subject=${encodeURIComponent(ASSUNTO_EMAIL)}&body=${encodeURIComponent(mensagem)}`, canal: 'email' }
  return null
}
