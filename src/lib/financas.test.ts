import { describe, expect, it } from 'vitest'
import { caixaDoMes, precoDaHora, precoDoServico } from './financas'
import { foraDoExpediente, relatorioExemplo } from '../dados/relatorio'

describe('preço da hora', () => {
  it('(1.200 + 3.000) ÷ 120 h ÷ (1 − 10% − 15%) = 46,67', () => {
    const r = precoDaHora({ custosFixos: 1200, retiradaDesejada: 3000, horasVendaveis: 120, taxasPct: 0.1, margemPct: 0.15 })
    expect(r.custoHora).toBeCloseTo(35)
    expect(r.precoMinimoHora).toBeCloseTo(46.67, 2)
  })
  it('recusa horas zero ou taxas + margem de 100%', () => {
    expect(precoDaHora({ custosFixos: 1, retiradaDesejada: 1, horasVendaveis: 0, taxasPct: 0, margemPct: 0 }).valido).toBe(false)
    expect(precoDaHora({ custosFixos: 1, retiradaDesejada: 1, horasVendaveis: 10, taxasPct: 0.5, margemPct: 0.5 }).valido).toBe(false)
  })
  it('serviço = horas × preço + material', () => {
    expect(precoDoServico(2, 50, 30)).toBe(130)
  })
})

describe('caixa do mês', () => {
  it('separa lucro real e sobra depois dos gastos pessoais', () => {
    const r = caixaDoMes({ entradas: 8000, gastosNegocio: 3000, gastosPessoais: 1200 })
    expect(r.lucroReal).toBe(5000)
    expect(r.sobra).toBe(3800)
    expect(r.margem).toBeCloseTo(0.625)
    expect(r.alertaMistura).toBe(true)
  })
})

describe('relatório de exemplo', () => {
  it('as conversas por hora somam o total e 138 são fora do expediente', () => {
    expect(relatorioExemplo.porHora.reduce((a, b) => a + b, 0)).toBe(relatorioExemplo.conversas)
    expect(foraDoExpediente(relatorioExemplo.porHora, relatorioExemplo.expediente)).toBe(138)
  })
  it('as partes do mais perguntado não passam de 100%', () => {
    expect(relatorioExemplo.maisPerguntado.reduce((a, b) => a + b.parte, 0)).toBeLessThanOrEqual(1)
  })
})
