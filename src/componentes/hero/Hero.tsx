import { Bot, Calculator, Clock3, HeartHandshake, Lock, PlayCircle } from 'lucide-react'
import { config } from '../../config'
import { BotaoLink } from '../comum/Botao'
import { BotaoContato } from '../comum/BotaoContato'
import { DemoRamos } from './DemoRamos'
import { CenaCaboFrio, CeuEstrelado } from '../cabo-frio/CenaCaboFrio'
import { numeroBonito } from '../../lib/numero'

const selos = [
  { icone: Clock3, texto: 'Atende de madrugada, no feriado e na sua folga' },
  { icone: Bot, texto: 'Avisa que é inteligência artificial' },
  { icone: HeartHandshake, texto: 'Passa para você o que pede uma pessoa' },
]

/**
 * Topo da página: o título e, logo abaixo, a Romana atendendo numa tela de WhatsApp.
 * O título não tem animação de entrada: ele aparece na primeira pintura (bom para o celular e para o Google).
 */
export function Hero() {
  const temVideo = Boolean(config.video.youtubeId || config.video.mp4)
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="escuro fundo-mar relative overflow-hidden pb-[13rem] pt-24 text-linho sm:pb-[17rem] md:pt-32 lg:pb-[20rem]">
      <div aria-hidden className="fundo-grade pointer-events-none absolute inset-0" />
      <CeuEstrelado />
      <CenaCaboFrio />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="vidro inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[0.72rem] uppercase tracking-wider text-turquesa-claro">
            <span className="ponto-online" aria-hidden />Agente de IA no WhatsApp · Cabo Frio e Região dos Lagos
          </p>
          <h1 id="inicio-titulo" className="mt-6 text-[2.3rem] font-extrabold sm:text-titulo-1">
            Você fecha às 18h. <span className="texto-brilho">O seu WhatsApp continua atendendo.</span>
          </h1>
          <p className="mt-5 max-w-[54ch] text-[1.06rem] leading-relaxed text-areia/85 sm:mt-7 sm:text-destaque">
            A Romana responde preço, horário e disponibilidade a qualquer hora, marca, confirma e lembra o cliente na véspera. Quando o assunto pede uma pessoa, ela chama você.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoContato origem="topo" comDiagnostico={false} className="max-[380px]:px-4" />
            {temVideo
              ? <BotaoLink href="#video" variante="claro" icone={<PlayCircle aria-hidden className="size-5" />}>Ver como funciona</BotaoLink>
              : <BotaoLink href="#painel" variante="claro" icone={<Calculator aria-hidden className="size-5" />}>Calcular quanto você perde</BotaoLink>}
          </div>
          <p className="mt-4 flex items-center gap-2 text-[0.9rem] text-areia/75"><Lock aria-hidden className="size-4 text-turquesa" />WhatsApp oficial da Romana: {numeroBonito(config.whatsappNumero)}</p>
          <ul className="mt-8 hidden gap-2.5 text-[0.9rem] text-areia/85 sm:grid sm:grid-cols-3 sm:gap-4">
            {selos.map(({ icone: Icone, texto }) => (
              <li key={texto} className="flex items-start gap-2"><Icone aria-hidden className="mt-0.5 size-4 shrink-0 text-turquesa" />{texto}</li>
            ))}
          </ul>
        </div>

        {/* a conversa em destaque, logo abaixo do título */}
        <div id="romana-atendendo" className="mt-14 md:mt-20">
          <p className="mb-5 text-center font-mono text-[0.72rem] uppercase tracking-[0.2em] text-turquesa-claro/80 md:text-left">Veja a Romana atendendo</p>
          <DemoRamos />
        </div>
      </div>
    </section>
  )
}
