/**
 * Roteiros do simulador "Teste a Romana na prática".
 * São respostas prontas, escritas para mostrar o comportamento. Nenhuma IA é chamada no site.
 * Negócios e preços são de exemplo.
 */
export type TipoBastidor = 'base' | 'agenda' | 'banco' | 'aviso' | 'pessoa' | 'pausa' | 'consentimento'

export interface Bastidor { tipo: TipoBastidor; texto: string }

export interface Pergunta {
  id: string
  pergunta: string
  resposta: string
  bastidores: Bastidor[]
  passaParaPessoa?: boolean
}

export interface Segmento {
  id: string
  nome: string
  negocio: string
  perguntas: Pergunta[]
}

export const segmentos: Segmento[] = [
  {
    id: 'pousada',
    nome: 'Pousada',
    negocio: 'Pousada Maré (exemplo)',
    perguntas: [
      {
        id: 'p1',
        pergunta: 'Qual o horário de check-in?',
        resposta: 'O check-in é a partir das 14h e o check-out até as 12h. Se você chegar mais cedo, pode deixar as malas na recepção.',
        bastidores: [{ tipo: 'base', texto: 'Resposta tirada das regras que a pousada cadastrou' }],
      },
      {
        id: 'p2',
        pergunta: 'Tem vaga para o feriado?',
        resposta: 'Para o feriado tenho o quarto standard (R$ 290 a diária) e a suíte com varanda (R$ 380), as duas com café da manhã. Quer que eu separe uma delas?',
        bastidores: [
          { tipo: 'agenda', texto: 'Planilha de disponibilidade da pousada consultada' },
          { tipo: 'banco', texto: 'Contato salvo no histórico da pousada' },
        ],
      },
      {
        id: 'p3',
        pergunta: 'Posso pagar o sinal por aqui?',
        resposta: 'O pagamento é combinado direto com a recepção, que te chama por aqui em seguida. Eu não peço dados de cartão nem senhas.',
        passaParaPessoa: true,
        bastidores: [
          { tipo: 'pessoa', texto: 'Pagamento: conversa passada para a recepção' },
          { tipo: 'aviso', texto: 'Aviso enviado no celular da recepção' },
        ],
      },
      {
        id: 'p4',
        pergunta: 'Quero receber promoções da pousada.',
        resposta: 'Combinado: vou te avisar das promoções da Pousada Maré por aqui, no máximo uma vez por mês. Para parar, é só responder SAIR.',
        bastidores: [
          { tipo: 'consentimento', texto: 'Consentimento registrado com data e hora' },
          { tipo: 'banco', texto: 'Contato marcado para receber promoções' },
        ],
      },
    ],
  },
  {
    id: 'salao',
    nome: 'Salão de beleza',
    negocio: 'Estúdio Rita (exemplo)',
    perguntas: [
      {
        id: 's1',
        pergunta: 'Quanto custa a progressiva?',
        resposta: 'A progressiva começa em R$ 180 e o valor final depende do comprimento do cabelo. Quer que eu veja um horário para uma avaliação rápida?',
        bastidores: [{ tipo: 'base', texto: 'Tabela de preços da Rita consultada' }],
      },
      {
        id: 's2',
        pergunta: 'Preciso remarcar meu horário de amanhã.',
        resposta: 'Sem problema. A Rita tem quinta às 10h ou sexta às 16h. Assim que você escolher, eu libero o horário de amanhã.',
        bastidores: [
          { tipo: 'agenda', texto: 'Agendamento localizado e horários novos conferidos' },
          { tipo: 'aviso', texto: 'Rita avisada da mudança' },
        ],
      },
      {
        id: 's3',
        pergunta: 'Meu couro cabeludo ficou ardendo depois da química.',
        resposta: 'Essa pergunta é para a Rita, porque envolve a sua saúde. Já passei sua mensagem para ela. Se a ardência estiver forte, procure um médico.',
        passaParaPessoa: true,
        bastidores: [
          { tipo: 'pessoa', texto: 'Assunto de saúde: conversa passada para a Rita com resumo' },
          { tipo: 'pausa', texto: 'Romana em pausa nesta conversa até a Rita assumir' },
        ],
      },
      {
        id: 's4',
        pergunta: 'Vocês atendem domingo?',
        resposta: 'O Estúdio Rita abre de terça a sábado, das 9h às 19h. Quer que eu veja o primeiro horário de terça?',
        bastidores: [{ tipo: 'base', texto: 'Horário de funcionamento lido na base do salão' }],
      },
    ],
  },
  {
    id: 'clinica',
    nome: 'Clínica ou consultório',
    negocio: 'Clínica Sorriso (exemplo)',
    perguntas: [
      {
        id: 'c1',
        pergunta: 'Quanto custa uma limpeza?',
        resposta: 'A consulta com limpeza custa R$ 220 e dura cerca de 50 minutos. Quer que eu veja um horário?',
        bastidores: [
          { tipo: 'base', texto: 'Valor tirado da tabela que a clínica cadastrou' },
          { tipo: 'banco', texto: 'Contato salvo no histórico' },
        ],
      },
      {
        id: 'c2',
        pergunta: 'Tem horário na quinta à tarde?',
        resposta: 'Na quinta tem 14h e 16h30. Qual prefere? Se nenhum servir, te mostro sexta.',
        bastidores: [{ tipo: 'agenda', texto: 'Horários livres conferidos na agenda da clínica' }],
      },
      {
        id: 'c3',
        pergunta: 'Que remédio eu tomo para a dor?',
        resposta: 'Sobre remédio eu não posso orientar, porque isso é avaliação de saúde. Já passei sua mensagem para a equipe. Se a dor estiver muito forte, procure um pronto atendimento.',
        passaParaPessoa: true,
        bastidores: [
          { tipo: 'pessoa', texto: 'Assunto de saúde: conversa passada para a equipe com prioridade' },
          { tipo: 'pausa', texto: 'Romana em pausa nesta conversa' },
        ],
      },
      {
        id: 'c4',
        pergunta: 'Vocês aceitam convênio?',
        resposta: 'A clínica atende particular e emite recibo para você pedir reembolso ao seu convênio. Quer que eu explique o que vai no recibo?',
        bastidores: [{ tipo: 'base', texto: 'Resposta encontrada na base da clínica' }],
      },
    ],
  },
]

/** Segmentos mostrados no site. Tire um da lista para escondê-lo sem apagar o roteiro. */
export const SEGMENTOS_DO_SITE = ['pousada', 'salao', 'clinica']
