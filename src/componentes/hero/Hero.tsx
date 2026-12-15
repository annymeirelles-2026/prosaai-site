import { Calculator } from 'lucide-react'
import { config } from '../../config'
import { BotaoLink } from '../comum/Botao'
import { BotaoContato } from '../comum/BotaoContato'
import { DemoRamos } from './DemoRamos'
import { VideoLeve } from './VideoLeve'

/**
 * Topo da página. O título não tem animação de entrada: ele é o maior elemento da primeira tela
 * e precisa aparecer na primeira pintura (bom para o celular e para o Google).
 * O botão de vídeo só aparece quando houver vídeo em src/config.ts.
 */
export function Hero() {
  const temVideo = Boolean(config.video.youtubeId || config.video.mp4)
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="escuro relative overflow-hidden bg-noite pb-16 pt-24 text-linho md:pb-28 md:pt-36">
      {/* Linhas de onda ao fundo, como o mar e a voz da logo */}
      <svg aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-72 w-[70rem] opacity-[0.12]" viewBox="0 0 1000 200" fill="none" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M0 ${90 + i * 18} C 160 ${40 + i * 18}, 320 ${150 + i * 18}, 500 ${90 + i * 18} S 840 ${40 + i * 18}, 1000 ${90 + i * 18}`} stroke="#C87D55" strokeWidth="2" />
        ))}
      </svg>
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
        <div className="lg:pt-10">
          <h1 id="inicio-titulo" className="text-[2.15rem] font-extrabold sm:text-titulo-1">Você fecha às 18h. O seu WhatsApp continua atendendo.</h1>
          <p className="mt-5 max-w-[52ch] text-[1.06rem] leading-relaxed text-areia/85 sm:mt-7 sm:text-destaque">
            A Romana responde preço, horário e disponibilidade em até 1 minuto, marca, confirma e lembra o cliente na véspera. Quando o assunto pede uma pessoa, ela chama você.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoContato origem="topo" comDiagnostico={false} className="max-[380px]:px-4" />
            <BotaoLink href="#painel" variante="claro" icone={<Calculator aria-hidden className="size-5" />}>Calcular quanto você perde</BotaoLink>
            {temVideo && <VideoLeve />}
          </div>
          <p className="mt-5 max-w-[50ch] text-sm text-areia/70">
            {config.pilotoFechado ? 'Piloto fechado, com lista de espera. ' : ''}A Romana avisa que é inteligência artificial e não pede senha nem cartão.{' '}
            <a className="font-semibold text-linho underline underline-offset-2 hover:text-terracota" href="#simulador">Ver a Romana atendendo</a>
          </p>
        </div>
        <div>
          <DemoRamos />
        </div>
      </div>
    </section>
  )
}
