/** Contas das ferramentas financeiras. Mesma lógica das planilhas Preço do Serviço e Caixa do Autônomo, simplificada. */

export interface EntradaPreco {
  custosFixos: number      // aluguel, internet, sistema, contador... por mês (R$)
  retiradaDesejada: number // quanto você quer tirar por mês para você (R$)
  horasVendaveis: number   // horas por mês em que você realmente atende cliente
  taxasPct: number         // impostos e taxas sobre a venda, ex.: maquininha (0 a 1)
  margemPct: number        // folga para imprevistos e crescimento (0 a 1)
}

export interface ResultadoPreco {
  custoHora: number
  precoMinimoHora: number
  /** false quando taxas + margem chegam a 100% ou as horas são zero */
  valido: boolean
}

/** preço mínimo da hora = (custos fixos + retirada) ÷ horas ÷ (1 − taxas − margem) */
export function precoDaHora(e: EntradaPreco): ResultadoPreco {
  const divisor = 1 - e.taxasPct - e.margemPct
  if (e.horasVendaveis <= 0 || divisor <= 0) return { custoHora: 0, precoMinimoHora: 0, valido: false }
  const custoHora = (e.custosFixos + e.retiradaDesejada) / e.horasVendaveis
  return { custoHora, precoMinimoHora: custoHora / divisor, valido: true }
}

/** Preço de um serviço: horas × preço da hora + material repassado sem lucro. */
export function precoDoServico(horas: number, precoHora: number, material: number): number {
  return Math.max(0, horas) * precoHora + Math.max(0, material)
}

export interface EntradaCaixa {
  entradas: number         // o que entrou de clientes no mês
  gastosNegocio: number    // gastos do negócio no mês
  gastosPessoais: number   // contas pessoais pagas com o dinheiro do negócio
}

export interface ResultadoCaixa {
  lucroReal: number        // entradas − gastos do negócio
  sobra: number            // lucro real − gastos pessoais pagos pelo negócio
  margem: number           // lucro real ÷ entradas
  alertaMistura: boolean   // houve gasto pessoal saindo do caixa do negócio
}

export function caixaDoMes(e: EntradaCaixa): ResultadoCaixa {
  const lucroReal = e.entradas - e.gastosNegocio
  return {
    lucroReal,
    sobra: lucroReal - e.gastosPessoais,
    margem: e.entradas > 0 ? lucroReal / e.entradas : 0,
    alertaMistura: e.gastosPessoais > 0,
  }
}
