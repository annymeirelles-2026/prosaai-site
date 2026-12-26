/**
 * CONFIGURAÇÃO DO SITE: o único arquivo que você precisa editar no dia a dia.
 * Depois de mudar, salve, suba no GitHub e a Vercel publica sozinha.
 */
export const config = {
  /**
   * WhatsApp da Prosa Aí, só números, com 55 + DDD + número.
   * Exemplo de formato: '5521900000000'.
   * Enquanto estiver vazio, os botões de WhatsApp aparecem desativados e o botão flutuante some.
   */
  whatsappNumero: '5522999739934',

  /**
   * Vídeo de demonstração. Preencha UM dos dois (ou nenhum).
   * youtubeId: o código depois de "v=" no endereço do YouTube (ex.: em youtube.com/watch?v=abc123XYZ, o código é abc123XYZ).
   * mp4: caminho de um arquivo colocado na pasta public (ex.: '/video/demonstracao.mp4').
   * Vazio: o botão do vídeo aparece como "Vídeo em produção".
   */
  video: {
    youtubeId: '',
    mp4: '/video/como-a-prosa-ai-funciona.mp4',
  },

  /**
   * Logo aprovada. Coloque o arquivo na pasta public (ex.: public/logo.png) e escreva aqui '/logo.png'.
   * Vazio: o cabeçalho mostra só o nome Prosa Aí.
   */
  logo: '',

  /**
   * Redes da Prosa Aí: o endereço completo de cada perfil, começando com https://.
   * Ex.: 'https://www.youtube.com/@seucanal' e 'https://www.instagram.com/seuperfil'.
   * Vazio: o ícone não aparece no rodapé.
   */
  redes: {
    youtube: 'https://www.youtube.com/@prosaaibr',
    instagram: 'https://www.instagram.com/prosa_ai/',
  },

  /**
   * E-mail de contato público. Enquanto não houver WhatsApp, os botões de contato abrem um e-mail
   * para este endereço, já com a mensagem pronta. Vazio: não aparece.
   */
  email: 'prosa.ai26@gmail.com',

  /**
   * Endereço oficial do site, usado no Google (endereço canônico e mapa do site).
   */
  site: 'https://prosaai.app.br/',

  /**
   * Piloto fechado: enquanto true, os botões convidam para a lista de espera do piloto
   * e o site explica o que acontece com o contato de quem entra na lista.
   */
  pilotoFechado: false,

  /**
   * Podcast Prosa Aí Lab. episodioSpotify: o código do episódio no endereço do Spotify
   * (em open.spotify.com/episode/1LZ6NaE899uVhQbyCDRC99, o código é 1LZ6NaE899uVhQbyCDRC99).
   * Vazio: a seção do podcast e o ícone do rodapé não aparecem.
   * vozesDeIA: true enquanto as vozes forem geradas por inteligência artificial (o site avisa).
   */
  podcast: {
    episodioSpotify: '1LZ6NaE899uVhQbyCDRC99',
    titulo: 'Prosa Aí: IA e Automação na Prática',
    duracao: '27 min',
    vozesDeIA: true,
  },
}
