import type { ReactNode } from 'react'
import { BotaoContato } from './BotaoContato'
import { useRevelar } from '../../lib/useRevelar'

interface Props {
  id: string
  titulo: string
  texto?: ReactNode
  children: ReactNode
  fundo?: 'linho' | 'areia' | 'noite'
  /** Conteúdo ao lado do título, em telas largas (ex.: um selo ou um botão) */
  lateral?: ReactNode
  /** Chamada curta no fim da seção: a pergunta e de onde veio o clique */
  chamada?: { pergunta: string; origem: string }
  /** Etiqueta curta acima do título, em letra de código (ex.: "01 · o problema") */
  rotulo?: string
}

const fundos = {
  linho: 'bg-linho text-grafite',
  areia: 'bg-areia text-grafite',
  noite: 'escuro bg-noite text-linho',
}

export function Secao({ id, titulo, texto, children, fundo = 'linho', lateral, chamada, rotulo }: Props) {
  const escuro = fundo === 'noite'
  const refTopo = useRevelar<HTMLElement>()
  const refCorpo = useRevelar<HTMLDivElement>()
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`${fundos[fundo]} relative overflow-hidden py-20 md:py-28`}>
      {/* grade fina ao fundo: sinal de tecnologia */}
      <div aria-hidden className={`pointer-events-none absolute inset-0 ${escuro ? 'fundo-grade' : 'fundo-grade-claro'}`} />
      {escuro && <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-turquesa/10 blur-3xl" />}
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <header ref={refTopo} className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="max-w-3xl">
            {rotulo && <p className={`mb-3 font-mono text-[0.72rem] uppercase tracking-[0.18em] ${escuro ? 'text-turquesa-claro/80' : 'text-petroleo'}`}>{rotulo}</p>}
            <h2 id={`${id}-titulo`} className={`text-titulo-2 font-bold ${escuro ? 'text-linho' : 'text-petroleo-escuro'}`}>{titulo}</h2>
            {texto && <div className={`mt-5 max-w-[62ch] text-destaque leading-relaxed ${escuro ? 'text-areia/80' : 'text-grafite-suave'}`}>{texto}</div>}
          </div>
          {lateral}
        </header>
        <div ref={refCorpo}>{children}</div>
        {chamada && (
          <div data-chamada className={`mt-12 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between ${escuro ? 'border-borda-noite' : 'border-borda'}`}>
            <p className={`text-destaque font-semibold ${escuro ? 'text-linho' : 'text-petroleo-escuro'}`}>{chamada.pergunta}</p>
            <BotaoContato origem={chamada.origem} variante={escuro ? 'claro' : 'secundario'} />
          </div>
        )}
      </div>
    </section>
  )
}
