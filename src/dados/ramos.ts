/**
 * Cenas da demonstração do topo, uma por ramo. Negócios, pessoas e preços são de exemplo.
 * "hora" é o horário em que a mensagem chega (formato 24 h); "dia" aparece quando a mensagem é de outro dia.
 */
export type Autor = 'cliente' | 'romana' | 'equipe'

export interface Mensagem {
  autor: Autor
  hora: string
  dia?: string
  texto: string
  /** Mensagem de áudio: duração; o texto vira a transcrição mostrada */
  audio?: string
  /** O que o fluxo faz nos bastidores quando esta mensagem sai */
  bastidor?: string
}

export interface Ramo {
  id: 'pousada' | 'salao' | 'clinica'
  nome: string
  negocio: string
  /** Horário em que tem alguém atendendo, em horas cheias (início, fim) */
  expediente: [number, number]
  resumo: string
  mensagens: Mensagem[]
}

export const ramos: Ramo[] = [
  {
    id: 'pousada',
    nome: 'Pousada',
    negocio: 'Pousada Maré (exemplo)',
    expediente: [8, 20],
    resumo: 'Reserva feita às 23h, com a recepção fechada, e pesquisa depois da estadia para quem aceitou.',
    mensagens: [
      { autor: 'cliente', hora: '23:14', texto: 'Boa noite! Tem quarto para casal de 20 a 22 de janeiro?' },
      { autor: 'romana', hora: '23:14', texto: 'Boa noite! Sou a Romana, assistente virtual da Pousada Maré, e uso inteligência artificial. Para 20 a 22/01 tenho a suíte com varanda: R$ 380 a diária, com café da manhã. Quer que eu reserve?', bastidor: 'Datas conferidas na planilha de disponibilidade da pousada' },
      { autor: 'cliente', hora: '23:16', texto: 'Quero! Aceita cachorro pequeno?' },
      { autor: 'romana', hora: '23:16', texto: 'Aceita, sem taxa. Deixei a suíte separada até amanhã às 12h, e a recepção combina o sinal com você pela manhã. Posso te mandar uma mensagem depois da estadia para saber como foi?', bastidor: 'Pré-reserva criada e recepção avisada para combinar o pagamento' },
      { autor: 'cliente', hora: '23:17', texto: 'Pode sim.' },
      { autor: 'romana', hora: '14:00', dia: '22/01', texto: 'Oi, Carla! Como foi a estadia na Pousada Maré? Se quiser, dê uma nota de 0 a 10. Para não receber mais mensagens assim, é só responder SAIR.', bastidor: 'Pesquisa enviada só porque a hóspede aceitou' },
    ],
  },
  {
    id: 'salao',
    nome: 'Salão de beleza',
    negocio: 'Estúdio Rita (exemplo)',
    expediente: [9, 19],
    resumo: 'Agendamento às 21h40 e lembrete na véspera, sem a dona parar o atendimento.',
    mensagens: [
      { autor: 'cliente', hora: '21:40', audio: '0:04', texto: 'Oi! Tem horário pra escova no sábado?' },
      { autor: 'romana', hora: '21:40', texto: 'Oi! Sou a Romana, assistente virtual da Rita, e uso inteligência artificial. Ouvi seu áudio: a escova leva cerca de 1 hora e custa R$ 70. No sábado a Rita tem 9h, 11h ou 15h. Qual fica melhor?', bastidor: 'Áudio transcrito e horários livres conferidos na agenda da Rita' },
      { autor: 'cliente', hora: '21:41', texto: '11h' },
      { autor: 'romana', hora: '21:41', texto: 'Marquei: escova, sábado às 11h. Na sexta eu te mando um lembrete para confirmar.', bastidor: 'Horário reservado na agenda' },
      { autor: 'romana', hora: '18:00', dia: 'sexta', texto: 'Oi, Ana! Amanhã às 11h tem escova com a Rita. Responda 1 para confirmar ou 2 para remarcar.', bastidor: 'Lembrete de véspera enviado' },
      { autor: 'cliente', hora: '18:03', dia: 'sexta', texto: '1' },
    ],
  },
  {
    id: 'clinica',
    nome: 'Clínica ou consultório',
    negocio: 'Clínica Sorriso (exemplo)',
    expediente: [8, 18],
    resumo: 'Caso de saúde às 6h50 vai direto para a equipe, com prioridade, antes de a clínica abrir.',
    mensagens: [
      { autor: 'cliente', hora: '06:50', texto: 'Bom dia, quebrou um pedaço do meu dente. Vocês atendem hoje?' },
      { autor: 'romana', hora: '06:50', texto: 'Bom dia! Sou a Romana, assistente virtual da Clínica Sorriso, e uso inteligência artificial. Como envolve a sua saúde, já passei sua mensagem para a equipe, que abre às 8h e te responde primeiro. Se houver dor forte ou sangramento, procure um pronto atendimento.', bastidor: 'Caso de saúde: passado para a equipe com prioridade' },
      { autor: 'cliente', hora: '06:52', texto: 'Obrigado, vou aguardar.' },
      { autor: 'equipe', hora: '08:02', texto: 'Bom dia, aqui é a Lia, da recepção. A dentista consegue te ver hoje às 10h. Pode ser?', bastidor: 'Equipe assumiu a conversa; a Romana ficou em pausa' },
      { autor: 'cliente', hora: '08:03', texto: 'Pode sim, obrigado!' },
    ],
  },
]

/** Ramos mostrados no site. Tire um da lista para escondê-lo sem apagar o roteiro. */
export const RAMOS_DO_SITE: Ramo['id'][] = ['pousada', 'salao', 'clinica']

/** Converte "23:14" em minutos desde a meia-noite. */
export function minutos(hora: string): number {
  const [h, m] = hora.split(':').map(Number)
  return h * 60 + m
}
