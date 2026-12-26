import { Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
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
  const [comSom, setComSom] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const refTexto = useRevelar<HTMLDivElement>()
  const refVideo = useRevelar<HTMLDivElement>()
  // Quem pediu menos movimento no sistema não vê o vídeo começar sozinho
  // Toca sozinho, sem som, quando aparece na tela, e pausa quando sai (a página abre leve).
  useEffect(() => {
    const v = video.current
    if (!v || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const obs = new IntersectionObserver(([i]) => { if (i.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.35 })
    obs.observe(v)
    return () => obs.disconnect()
  }, [])
  if (!config.video.mp4) return null
  const alternarSom = () => {
    const v = video.current
    if (!v) return
    v.muted = comSom
    if (!comSom) { v.currentTime = 0; v.play().catch(() => {}) }
    setComSom(!comSom)
  }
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
              <video ref={video} src={config.video.mp4} poster="/video/capa-video.jpg" muted loop playsInline preload="none" controls={comSom} aria-label="Vídeo: como a Prosa Aí funciona, a história do Seu Zé" className="size-full object-cover" />
              <button type="button" onClick={alternarSom} className="absolute left-1/2 top-4 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-noite/80 px-4 text-sm font-semibold text-linho ring-1 ring-turquesa/40 backdrop-blur transition-colors hover:bg-noite focus-visible:outline-turquesa" aria-pressed={comSom}>
                {comSom ? <VolumeX aria-hidden className="size-4" /> : <Volume2 aria-hidden className="size-4" />}
                {comSom ? 'Tirar o som' : 'Ouvir do começo'}
              </button>
            </div>
          </div>
          <p className="mt-4 text-center text-legenda text-areia/65">Personagens e pousada são inventados. A narração usa voz criada com inteligência artificial.</p>
        </div>
      </div>
    </section>
  )
}
