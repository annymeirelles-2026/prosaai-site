import { Headphones, PlayCircle } from 'lucide-react'
import { useState } from 'react'
import { config } from '../config'
import { Botao } from './comum/Botao'
import { Secao } from './comum/Secao'

export const linkEpisodio = config.podcast.episodioSpotify
  ? `https://open.spotify.com/episode/${encodeURIComponent(config.podcast.episodioSpotify)}`
  : ''

/**
 * Episódio do podcast. O tocador do Spotify só carrega depois do toque, para o site continuar
 * sem cookies de terceiros até a pessoa pedir. Sem episódio configurado, a seção não aparece.
 */
export function Podcast() {
  const [tocar, setTocar] = useState(false)
  if (!config.podcast.episodioSpotify) return null
  const id = encodeURIComponent(config.podcast.episodioSpotify)
  return (
    <Secao
      id="podcast"
      fundo="noite"
      titulo="Ouça a equipe."
      texto={<p>No podcast Prosa Aí Lab, um episódio sobre como tirar o trabalho repetitivo das costas de quem atende, sem precisar programar.{config.podcast.vozesDeIA && ' As vozes do episódio são geradas por inteligência artificial, a partir dos materiais da Prosa Aí.'}</p>}
    >
      <div className="rounded-cartao border border-borda bg-white p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-petroleo text-linho"><Headphones aria-hidden className="size-5" /></span>
          <div>
            <p className="font-semibold text-petroleo-escuro">{config.podcast.titulo}</p>
            <p className="text-sm text-grafite-suave">Prosa Aí Lab · Ouça a equipe · {config.podcast.duracao} · publicado em 14/12/2026</p>
          </div>
        </div>
        {tocar ? (
          <iframe
            className="h-[152px] w-full rounded-xl"
            src={`https://open.spotify.com/embed/episode/${id}`}
            title={`Episódio do Prosa Aí Lab: ${config.podcast.titulo}`}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col gap-3 rounded-xl bg-linho p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-legenda text-grafite-suave">Nada do Spotify carrega antes do seu toque. Ao tocar aqui, o tocador vem do Spotify, que pode usar cookies próprios; se preferir, abra direto no Spotify.</p>
            <div className="flex flex-wrap gap-2">
              <Botao variante="secundario" onClick={() => setTocar(true)} icone={<PlayCircle aria-hidden className="size-5" />}>Tocar aqui</Botao>
              <a className="inline-flex min-h-12 items-center rounded-full px-4 font-semibold text-petroleo underline underline-offset-2 hover:bg-petroleo-claro" href={linkEpisodio} target="_blank" rel="noopener noreferrer">Abrir no Spotify</a>
            </div>
          </div>
        )}
      </div>
    </Secao>
  )
}
