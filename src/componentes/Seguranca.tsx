import { Ban, Cookie, FileDown, HandHeart, Lock, MessageSquareOff, ShieldCheck } from 'lucide-react'
import { Secao } from './comum/Secao'

const nuncaPede = [
  'Senha de banco, de aplicativo ou de e-mail',
  'Código que chega por SMS, e-mail ou aplicativo do banco',
  'Número, validade ou código de segurança do cartão',
]

const site = [
  { icone: Cookie, titulo: 'Sem cookies e sem rastreadores', texto: 'Este site não usa ferramentas de análise, anúncios nem pixels de terceiros, e as fontes ficam no próprio site. O vídeo e o podcast só carregam do YouTube e do Spotify se você tocar neles; a partir daí, valem as regras desses serviços.' },
  { icone: Lock, titulo: 'Nada do que você digita é guardado', texto: 'Os números do painel e das ferramentas ficam só nesta página. Ao fechar a aba, somem. Não existe formulário nem banco de dados por trás.' },
  { icone: FileDown, titulo: 'O diagnóstico é seu', texto: 'O arquivo .csv é montado no seu navegador. Os botões de contato só abrem uma mensagem pronta, e quem decide enviar é você.' },
]

export function Seguranca() {
  return (
    <Secao id="seguranca" chamada={{ pergunta: 'Ficou alguma dúvida sobre os dados?', origem: 'seguranca' }} titulo="Segurança e privacidade, por escrito." texto={<p>Quem entrega as conversas dos clientes precisa saber exatamente o que acontece com elas. Por isso estas regras valem para a Romana e para este site.</p>}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="rounded-cartao bg-noite p-7 text-linho escuro">
          <Ban aria-hidden className="mb-4 size-7 text-terracota" />
          <h3 className="text-titulo-3 font-bold">A Romana nunca pede</h3>
          <ul className="mt-5 space-y-3">
            {nuncaPede.map((t) => <li key={t} className="flex gap-3 border-b border-borda-noite pb-3 text-areia/90 last:border-0"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-terracota" />{t}</li>)}
          </ul>
          <p className="mt-5 text-areia/80">Pagamento, sinal e reembolso são sempre combinados com uma pessoa do seu negócio. Se alguém pedir esses dados em nome da Romana, não é ela.</p>
        </div>

        <div className="space-y-6">
          <div className="flex gap-4">
            <ShieldCheck aria-hidden className="mt-1 size-6 shrink-0 text-petroleo" />
            <div>
              <h3 className="font-bold text-petroleo-escuro">Avisa que é inteligência artificial</h3>
              <p className="mt-1 text-grafite-suave">Na primeira mensagem, a Romana diz que é uma assistente virtual com inteligência artificial, para que usa os dados da conversa e como falar com uma pessoa.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <MessageSquareOff aria-hidden className="mt-1 size-6 shrink-0 text-petroleo" />
            <div>
              <h3 className="font-bold text-petroleo-escuro">Mensagem depois do atendimento só com autorização</h3>
              <p className="mt-1 text-grafite-suave">
                Pesquisa de satisfação, pedido de avaliação e promoções só vão para quem aceitou receber, com o nome do seu negócio dito na hora de aceitar. Quem quiser parar responde SAIR, sem custo e sem explicação. É o que pedem a Lei Geral de Proteção de Dados (<a className="text-petroleo underline underline-offset-2" href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" target="_blank" rel="noopener noreferrer">art. 7º, I, e art. 8º, § 5º</a>) e as <a className="text-petroleo underline underline-offset-2" href="https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in" target="_blank" rel="noopener noreferrer">regras do WhatsApp para empresas</a>.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <HandHeart aria-hidden className="mt-1 size-6 shrink-0 text-petroleo" />
            <div>
              <h3 className="font-bold text-petroleo-escuro">Uma pessoa sempre por perto</h3>
              <p className="mt-1 text-grafite-suave">Saúde, reclamação, pagamento ou pedido para falar com alguém: a Romana passa a conversa com um resumo e para de responder até a sua equipe assumir.</p>
            </div>
          </div>
        </div>
      </div>

      <h3 className="mt-16 text-titulo-3 font-bold text-petroleo-escuro">E neste site</h3>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {site.map(({ icone: Icone, titulo, texto }) => (
          <div key={titulo} className="border-t-2 border-borda pt-5">
            <Icone aria-hidden className="mb-3 size-6 text-petroleo" />
            <p className="font-semibold text-grafite">{titulo}</p>
            <p className="mt-1 text-grafite-suave">{texto}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-grafite-suave">O vídeo (YouTube, em modo de privacidade reforçada) e o episódio do podcast (Spotify) só carregam depois que você toca neles. Se você escrever para entrar na lista de espera do piloto, seu nome, o do seu negócio e o seu contato servem só para isso e são apagados quando você pedir.</p>
    </Secao>
  )
}
