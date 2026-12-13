const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const inteiro = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })
const umaCasa = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })

export const reais = (v: number) => moeda.format(Math.round(v))
const moedaCentavos = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const reaisCentavos = (v: number) => moedaCentavos.format(v)
export const numero = (v: number) => inteiro.format(Math.round(v))
export const decimal = (v: number) => umaCasa.format(v)
export const porcento = (v: number) => `${umaCasa.format(v * 100)}%`

/** 1 → "1 min", 90 → "1 h 30 min", 1440 → "24 h" */
export function tempo(minutos: number): string {
  if (minutos < 60) return `${Math.round(minutos)} min`
  const h = Math.floor(minutos / 60)
  const m = Math.round(minutos % 60)
  return m === 0 ? `${h} h` : `${h} h ${m} min`
}
