import { Bot, Calculator, Clock3, HeartHandshake } from 'lucide-react'
import { config } from '../../config'
import { BotaoLink } from '../comum/Botao'
import { BotaoContato } from '../comum/BotaoContato'
import { DemoRamos } from './DemoRamos'
import { VideoLeve } from './VideoLeve'

/** Rede de pontos ligados (sinal de tecnologia), desenhada no próprio código */
function Rede() {
  const nos: [number, number][] = [[40, 60], [140, 30], [230, 90], [320, 40], [390, 120], [300, 170], [190, 160], [90, 150]]
  const ligacoes = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [1, 6], [2, 5], [2, 6]]
  return (
    <svg aria-hidden viewBox="0 0 430 200" className="pointer-events-none absolute -right-10 top-16 hidden w-[34rem] opacity-60 lg:block">
      {ligacoes.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={nos[a][0]} y1={nos[a][1]} x2={nos[b][0]} y2={nos[b][1]} stroke="#2BC8DA" strokeOpacity="0.25" strokeWidth="1" />
      ))}
      {nos.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="7" fill="#2BC8DA" fillOpacity="0.12" />
          <circle cx={x} cy={y} r="2.6" fill={i % 3 === 0 ? '#C87D55' : '#9BE7F0'} />
        </g>
      ))}
    </svg>
  )
}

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
    <section id="inicio" aria-labelledby="inicio-titulo" className="escuro fundo-mar relative overflow-hidden pb-20 pt-24 text-linho md:pb-28 md:pt-32">
      <div aria-hidden className="fundo-grade pointer-events-none absolute inset-0" />
      {/* ondas do mar, finas como sinal de rádio */}
      <svg aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-64 w-[80rem] opacity-[0.18]" viewBox="0 0 1000 200" fill="none" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M0 ${90 + i * 18} C 160 ${40 + i * 18}, 320 ${150 + i * 18}, 500 ${90 + i * 18} S 840 ${40 + i * 18}, 1000 ${90 + i * 18}`} stroke="#2BC8DA" strokeWidth="1.6" />
        ))}
      </svg>
      <Rede />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="vidro inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[0.72rem] uppercase tracking-wider text-turquesa-claro">
            <span className="ponto-online" aria-hidden />Agente de IA no WhatsApp · 24 horas
          </p>
          <h1 id="inicio-titulo" className="mt-6 text-[2.3rem] font-extrabold sm:text-titulo-1">
            Você fecha às 18h. <span className="texto-brilho">O seu WhatsApp continua atendendo.</span>
          </h1>
          <p className="mt-5 max-w-[54ch] text-[1.06rem] leading-relaxed text-areia/85 sm:mt-7 sm:text-destaque">
            A Romana responde preço, horário e disponibilidade em até 1 minuto, marca, confirma e lembra o cliente na véspera. Quando o assunto pede uma pessoa, ela chama você.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoContato origem="topo" comDiagnostico={false} className="shadow-[0_10px_30px_-10px_rgb(200_125_85/0.8)] max-[380px]:px-4" />
            <BotaoLink href="#painel" variante="claro" icone={<Calculator aria-hidden className="size-5" />}>Calcular quanto você perde</BotaoLink>
            {temVideo && <VideoLeve />}
          </div>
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
