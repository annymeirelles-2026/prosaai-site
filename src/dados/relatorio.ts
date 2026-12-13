/**
 * Relatório do mês de EXEMPLO. Todos os números são inventados para mostrar
 * o que o dono do negócio recebe. Não são resultados de cliente.
 */
export const relatorioExemplo = {
  negocio: 'Pousada Maré (exemplo)',
  periodo: 'novembro',
  expediente: [8, 20] as [number, number],
  conversas: 412,
  passadasParaVoce: 141,
  minutosPorConversa: 8,
  reservasIniciadas: 61,
  respostasPesquisa: 47,
  notaMedia: 9.1,
  /** Conversas novas por hora do dia (0 a 23). Soma 412. */
  porHora: [6, 4, 2, 1, 1, 2, 5, 11, 18, 22, 24, 23, 19, 18, 21, 23, 24, 26, 27, 29, 31, 30, 26, 19],
  maisPerguntado: [
    { assunto: 'Preço da diária', parte: 0.31 },
    { assunto: 'Datas livres', parte: 0.24 },
    { assunto: 'Aceita animais', parte: 0.12 },
    { assunto: 'Horário de check-in', parte: 0.1 },
    { assunto: 'Estacionamento', parte: 0.08 },
  ],
}

export function foraDoExpediente(porHora: number[], [inicio, fim]: [number, number]) {
  return porHora.reduce((soma, n, h) => (h < inicio || h >= fim ? soma + n : soma), 0)
}
