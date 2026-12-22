/**
 * Perguntas frequentes. O mesmo texto vai para a página e para os dados estruturados do Google
 * (o Google pede que as duas versões sejam iguais).
 */
export interface PerguntaFrequente { pergunta: string; resposta: string }

export const perguntasFrequentes: PerguntaFrequente[] = [
  {
    pergunta: 'Mantenho o meu número de WhatsApp?',
    resposta: 'A ideia é a Romana atender no WhatsApp do seu negócio, sem o cliente precisar baixar aplicativo. A forma de conectar o número é definida na conversa de diagnóstico.',
  },
  {
    pergunta: 'Preciso do WhatsApp Business ou da API oficial?',
    resposta: 'Depende do volume de mensagens e de como o seu negócio usa o WhatsApp hoje. Isso é definido no diagnóstico, seguindo as regras do WhatsApp para empresas. Não existe uma forma única para todo mundo.',
  },
  {
    pergunta: 'Quanto tempo leva a implantação?',
    resposta: 'O caminho é sempre o mesmo: conversa de diagnóstico, base de respostas escrita com você, conversas da sua equipe com a Romana antes de qualquer cliente e só então a Romana entra no ar. O tempo de cada etapa depende do negócio.',
  },
  {
    pergunta: 'Tem fidelidade? Como cancelo?',
    resposta: 'Prazo e cancelamento são combinados por escrito antes de qualquer compromisso, de um jeito simples e sem letra miúda.',
  },
  {
    pergunta: 'O que acontece quando o cliente quer falar com uma pessoa?',
    resposta: 'A Romana avisa logo no começo que é inteligência artificial. Quando o assunto é pagamento, reclamação, saúde ou o cliente pede para falar com alguém, ela passa a conversa para a sua equipe com um resumo do que a pessoa quer.',
  },
  {
    pergunta: 'Como eu começo?',
    resposta: 'Toque em "Converse com a Romana". Ela explica como funciona e, se fizer sentido, passa a conversa para uma pessoa da Prosa Aí. O site não fecha venda nem recebe pagamento. Seu nome, o do seu negócio e o seu contato servem só para falarmos sobre a Prosa Aí, não são repassados a ninguém e são apagados quando você pedir.',
  },
  {
    pergunta: 'A Romana é um robô?',
    resposta: 'É um atendimento automático no WhatsApp, mas não um chatbot de menu com opções numeradas: a Romana é uma atendente virtual com inteligência artificial, preparada só com as informações do seu negócio, de pousadas a salões e clínicas. Ela se apresenta como inteligência artificial na primeira mensagem e chama uma pessoa quando o assunto pede.',
  },
  {
    pergunta: 'Quanto custa?',
    resposta: 'A Romana te passa os valores na conversa. Tudo fica por escrito antes de qualquer compromisso, e se houver custo do próprio WhatsApp, ele é explicado antes.',
  },
  {
    pergunta: 'Como ficam os dados dos meus clientes?',
    resposta: 'A Romana avisa que é inteligência artificial e para que usa os dados da conversa, só manda pesquisa ou promoção para quem aceitou e respeita o pedido de quem quer parar ou apagar os dados, como pede a Lei Geral de Proteção de Dados. As regras ficam por escrito antes de qualquer compromisso.',
  },
]
