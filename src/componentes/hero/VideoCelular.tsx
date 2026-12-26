import { Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { config } from '../../config'

/**
 * O vídeo da Prosa Aí roda sozinho no topo, numa moldura de celular, sem som e em repetição.
 * Os navegadores só deixam um vídeo começar sozinho se estiver sem som; o botão liga o som.
 */
export function VideoCelular() {
  const [comSom, setComSom] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  // garante o início em navegadores que ignoram o autoplay depois da pré-renderização
  useEffect(() => { const v = video.current; if (!v) return; v.muted = true; v.play().catch(() => {}) }, [])
  if (!config.video.mp4) return null
  const alternarSom = () => {
    const v = video.current
    if (!v) return
    if (!comSom) { v.currentTime = 0; v.muted = false; v.play().catch(() => {}) } else v.muted = true
    setComSom(!comSom)
  }
  return (
    <figure className="mx-auto w-full max-w-[17rem] lg:max-w-[18.5rem]">
      <div className="flutuar relative rounded-[2.6rem] bg-[#0B1520] p-2.5 shadow-[0_40px_80px_-30px_rgb(43_200_218/0.5)] ring-1 ring-turquesa/25">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[2.1rem] bg-noite-2">
          <video ref={video} src={config.video.mp4} poster="/video/capa-video.jpg" autoPlay muted loop playsInline preload="auto" aria-label="Vídeo: como a Prosa Aí funciona, a história do Seu Zé" className="size-full object-cover" />
          <button type="button" onClick={alternarSom} aria-pressed={comSom} className="absolute bottom-4 left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-noite/80 px-4 text-sm font-semibold text-linho ring-1 ring-turquesa/40 backdrop-blur transition-colors hover:bg-noite">
            {comSom ? <VolumeX aria-hidden className="size-4" /> : <Volume2 aria-hidden className="size-4" />}
            {comSom ? 'Tirar o som' : 'Ouvir com som'}
          </button>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[0.8rem] text-areia/65">Personagens inventados. Narração com voz criada por inteligência artificial.</figcaption>
    </figure>
  )
}
