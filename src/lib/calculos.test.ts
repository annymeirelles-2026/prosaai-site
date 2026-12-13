import { describe, expect, it } from 'vitest'
import { calcular, ENTRADAS_INICIAIS, perdaPorEspera, projetar, SUPOSICOES_INICIAIS } from './calculos'

const s = SUPOSICOES_INICIAIS
const e = ENTRADAS_INICIAIS

describe('perdaPorEspera', () => {
  it('é zero sem espera e metade da perda máxima no tempo de meia perda', () => {
    expect(perdaPorEspera(0, s)).toBe(0)
    expect(perdaPorEspera(s.tempoMeiaPerdaMin, s)).toBeCloseTo(s.perdaMaxima / 2)
  })
  it('cresce com a espera e nunca passa da perda máxima', () => {
    expect(perdaPorEspera(120, s)).toBeGreaterThan(perdaPorEspera(30, s))
    expect(perdaPorEspera(1e9, s)).toBeLessThanOrEqual(s.perdaMaxima)
  })
})

describe('calcular com os valores iniciais', () => {
  const r = calcular(e, s)
  it('horas liberadas = contatos × minutos × parte resolvida pelo agente ÷ 60', () => {
    expect(r.horasLiberadas).toBeCloseTo((300 * 8 * 0.6) / 60) // 24 h
  })
  it('perda manual com 120 min = 30% × 120/180 = 20%', () => {
    expect(r.manual.perda).toBeCloseTo(0.2)
    expect(r.manual.contatosPerdidos).toBeCloseTo(60)
  })
  it('receita manual = (300 − 60) × 20% × 150', () => {
    expect(r.manual.receita).toBeCloseTo(240 * 0.2 * 150) // 7.200
  })
  it('economia = horas liberadas × custo da hora − mensalidade', () => {
    expect(r.economiaMensal).toBeCloseTo(24 * 25 - 400) // 200
  })
  it('ganho mensal = economia + receita recuperada', () => {
    expect(r.ganhoMensal).toBeCloseTo(r.economiaMensal + r.receitaRecuperada)
  })
  it('a implantação de 800 se paga no 1º mês quando o ganho mensal passa de 800', () => {
    expect(r.ganhoMensal).toBeGreaterThan(800)
    expect(r.mesRetorno).toBe(1)
  })
})

describe('casos de borda', () => {
  it('sem contatos, nada é perdido e o agente só custa a mensalidade', () => {
    const r = calcular({ ...e, contatosMes: 0 }, s)
    expect(r.horasLiberadas).toBe(0)
    expect(r.economiaMensal).toBe(-s.mensalidade)
    expect(r.mesRetorno).toBeNull()
  })
  it('porcentagens acima de 100% são limitadas a 100%', () => {
    const r = calcular(e, { ...s, resolvidasPeloAgente: 2, taxaFechamento: 1.5 })
    expect(r.horasLiberadas).toBeCloseTo((300 * 8) / 60)
    expect(r.manual.vendas).toBeCloseTo(r.manual.conversasAtendidas)
  })
  it('campo apagado (NaN) ou negativo volta ao valor inicial em vez de quebrar a conta', () => {
    const r = calcular({ ...e, ticketMedio: NaN }, { ...s, perdaMaxima: NaN, mensalidade: -5 })
    expect(r).toEqual(calcular(e, s))
  })
  it('a projeção desconta a implantação só no acumulado do agente', () => {
    const r = calcular(e, s)
    const p = projetar(r, 800, 12)
    expect(p).toHaveLength(12)
    expect(p[0].agente).toBeCloseTo(r.agente.resultado - 800)
    expect(p[11].manual).toBeCloseTo(r.manual.resultado * 12)
  })
})
