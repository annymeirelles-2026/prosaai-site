import { PlayCircle } from 'lucide-react'
import { useRef, useState } from 'react'
import { config } from '../config'
import { BotaoContato } from './comum/BotaoContato'
import { useRevelar } from '../lib/useRevelar'

const passos = [
  { titulo: 'O cliente escreve a qualquer hora', texto: 'De madrugada, no domingo ou com você ocupado atendendo.' },
  { titulo: 'A Romana responde com o jeito do seu negócio', texto: 'Preço, horário, disponibilidade e reserva, avisando que é inteligência artificial.' },
  { titulo: 'O que pede gente vai para você', texto: 'Pagamento, reclamação e pedido especial chegam com um resumo.' },
]

/** Vídeo da Prosa Aí numa moldura de celular. Só carrega quando a pessoa toca no play. */
export function VideoComoFunciona() {
  const [tocando, setTocando] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const refTexto = useRevelar<HTMLDivElement>()
  const refVideo = useRevelar<HTMLDivElement>()
  if (!config.video.mp4) return null
  const tocar = () => { setTocando(true); requestAnimationFrame(() => video.current?.play().catch(() => {})) }
  return (
    <section id="video" aria-labelledby="video-titulo" className="escuro relative overflow-hidden bg-noite pb-20 pt-6 text-linho md:pb-28">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 size-[30rem] rounded-full bg-petroleo/30 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
        <div ref={refTexto}>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-turquesa-claro/80">feito em Cabo Frio · Região dos Lagos</p>
          <h2 id="video-titulo" className="mt-3 text-titulo-2 font-bold">Veja como a gente faz, em 2 minutos.</h2>
          <p className="mt-5 max-w-[52ch] text-destaque leading-relaxed text-areia/85">A história do Seu Zé, dono de pousada, que parou de perder reserva de madrugada.</p>
          <ol className="mt-8 space-y-5">
            {passos.map((p, i) => (
              <li key={p.titulo} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-turquesa/15 font-mono text-sm font-bold text-turquesa ring-1 ring-turquesa/40">{i + 1}</span>
                <div>
                  <p className="font-semibold text-linho">{p.titulo}</p>
                  <p className="mt-0.5 text-areia/75">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <BotaoContato origem="video" className="mt-10" />
        </div>

        <div ref={refVideo} className="mx-auto w-full max-w-[19rem]">
          <div className="relative rounded-[2.6rem] bg-[#0B1520] p-2.5 shadow-[0_40px_80px_-30px_rgb(43_200_218/0.45)] ring-1 ring-turquesa/25">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[2.1rem] bg-noite-2">
              {tocando ? (
                <video ref={video} src={config.video.mp4} poster="/video/capa-video.jpg" controls playsInline preload="metadata" className="size-full object-cover">
                  <track kind="captions" />
                </video>
              ) : (
                <button type="button" onClick={tocar} className="group absolute inset-0 grid place-items-center" aria-label="Tocar o vídeo: como a Prosa Aí funciona, 2 minutos">
                  <img src="/video/capa-video.jpg" alt="" width={720} height={1280} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-noite/80 via-noite/10 to-transparent" />
                  <span className="relative grid size-20 place-items-center rounded-full bg-turquesa text-noite shadow-[0_0_0_10px_rgb(43_200_218/0.25)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
                    <PlayCircle aria-hidden className="size-10" />
                  </span>
                  <span className="absolute inset-x-0 bottom-5 text-center text-sm font-semibold text-linho">Tocar · 2 min</span>
                </button>
              )}
            </div>
          </div>
          <p className="mt-4 text-center text-legenda text-areia/65">Personagens e pousada são inventados. A narração usa voz criada com inteligência artificial.</p>
        </div>
      </div>
    </section>
  )
}
