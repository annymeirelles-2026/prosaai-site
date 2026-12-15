import type { Entradas, Resultado } from './calculos'
import { reais, numero, tempo } from './formatar'

/** Devolve só os dígitos se o número parece válido (12 ou 13 dígitos começando com 55), ou null. */
export function numeroValido(bruto: string): string | null {
  const digitos = bruto.replace(/\D/g, '')
  return /^55\d{10,11}$/.test(digitos) ? digitos : null
}

export function linkWhatsApp(numeroBruto: string, mensagem: string): string | null {
  const n = numeroValido(numeroBruto)
  if (!n) return null
  return `https://wa.me/${n}?text=${encodeURIComponent(mensagem)}`
}

/** Mensagem do piloto fechado: entra na lista de espera. */
export const MENSAGEM_PILOTO =
  'Olá! Vim pelo site da Prosa Aí e quero pedir um diagnóstico e entrar na lista de espera do piloto fechado da Romana.\nMeu nome:\nMeu negócio:\nCidade:'

/** Mensagem para quando o piloto abrir (config.pilotoFechado = false). */
export const MENSAGEM_ABERTA =
  'Olá! Vim pelo site da Prosa Aí e quero entender como a Romana funcionaria no meu negócio.'

/** Compatibilidade com o código antigo */
export const MENSAGEM_PADRAO = MENSAGEM_ABERTA

/** De onde veio o clique: vai no fim da mensagem para você saber qual botão funcionou, sem rastreador. */
export type Origem = string

export function comOrigem(mensagem: string, origem: Origem): string {
  return `${mensagem}\n(site · ${origem})`
}

export function mensagemDiagnostico(e: Entradas, r: Resultado): string {
  return [
    'Olá! Fiz a simulação no site da Prosa Aí.',
    `Recebo cerca de ${numero(e.contatosMes)} contatos por mês, respondo em média em ${tempo(e.tempoRespostaMin)} e a venda média é de ${reais(e.ticketMedio)}.`,
    `A estimativa mostrou ${numero(r.horasLiberadas)} horas liberadas e ganho de ${reais(r.ganhoMensal)} por mês.`,
    'Quero entender se faz sentido para o meu negócio.',
  ].join('\n')
}
