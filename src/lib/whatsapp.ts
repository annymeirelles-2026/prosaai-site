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

export const MENSAGEM_PADRAO =
  'Olá! Vim pelo site da Prosa Aí e quero entender como um agente de atendimento no WhatsApp funcionaria no meu negócio.'

export function mensagemDiagnostico(e: Entradas, r: Resultado): string {
  return [
    'Olá! Fiz a simulação no site da Prosa Aí.',
    `Recebo cerca de ${numero(e.contatosMes)} contatos por mês, respondo em média em ${tempo(e.tempoRespostaMin)} e a venda média é de ${reais(e.ticketMedio)}.`,
    `A estimativa mostrou ${numero(r.horasLiberadas)} horas liberadas e ganho de ${reais(r.ganhoMensal)} por mês.`,
    'Quero entender se faz sentido para o meu negócio.',
  ].join('\n')
}
