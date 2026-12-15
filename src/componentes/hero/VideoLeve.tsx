import { AnimatePresence, motion } from 'framer-motion'
import { PlayCircle, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { config } from '../../config'
import { Botao } from '../comum/Botao'

/**
 * Botão + janela de vídeo. Nada do YouTube carrega antes do clique em "Tocar vídeo",
 * o que mantém a página leve e evita cookies de terceiros sem a pessoa pedir.
 */
export function VideoLeve() {
  const temVideo = Boolean(config.video.youtubeId || config.video.mp4)
  const [aberto, setAberto] = useState(false)
  const [tocar, setTocar] = useState(false)
  const fechar = useRef<HTMLButtonElement>(null)
  const gatilho = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!aberto) return
    fechar.current?.focus()
    const aoTeclar = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(false) }
    document.addEventListener('keydown', aoTeclar)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', aoTeclar); document.body.style.overflow = ''; gatilho.current?.focus() }
  }, [aberto])

  return (
    <>
      {/* Sem vídeo configurado, o botão não aparece (o topo só mostra VideoLeve quando há vídeo) */}
      <Botao ref={gatilho} variante="claro" disabled={!temVideo} onClick={() => { setAberto(true); setTocar(false) }} icone={<PlayCircle aria-hidden className="size-5" />}>
        Ver o vídeo da Romana
      </Botao>
      <AnimatePresence>
        {aberto && (
          <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-grafite/80 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAberto(false)}>
            <motion.div role="dialog" aria-modal="true" aria-label="Vídeo de demonstração da Prosa Aí" initial={{ scale: 0.96, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96 }} className="w-full max-w-3xl rounded-cartao bg-linho p-3 text-grafite shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="mb-2 flex justify-end">
                <button ref={fechar} type="button" onClick={() => setAberto(false)} className="grid size-11 place-items-center rounded-full hover:bg-borda" aria-label="Fechar vídeo"><X aria-hidden /></button>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-lg bg-grafite">
                {config.video.mp4 ? (
                  <video src={config.video.mp4} controls preload="none" className="size-full" />
                ) : tocar ? (
                  <iframe className="size-full" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(config.video.youtubeId)}?autoplay=1&rel=0`} title="Demonstração da Prosa Aí" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
                ) : (
                  <div className="grid size-full place-items-center p-6 text-center text-areia">
                    <div>
                      <p className="mb-4 max-w-md text-legenda text-areia/85">Ao tocar, o vídeo carrega do YouTube, que pode usar cookies próprios.</p>
                      <Botao onClick={() => setTocar(true)} icone={<PlayCircle aria-hidden className="size-5" />}>Tocar vídeo</Botao>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
