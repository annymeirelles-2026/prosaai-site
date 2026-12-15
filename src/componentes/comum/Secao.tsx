import type { ReactNode } from 'react'
import { BotaoContato } from './BotaoContato'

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
}

const fundos = {
  linho: 'bg-linho text-grafite',
  areia: 'bg-areia text-grafite',
  noite: 'escuro bg-noite text-linho',
}

export function Secao({ id, titulo, texto, children, fundo = 'linho', lateral, chamada }: Props) {
  const escuro = fundo === 'noite'
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`${fundos[fundo]} py-20 md:py-28`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="max-w-3xl">
            <h2 id={`${id}-titulo`} className={`text-titulo-2 font-bold ${escuro ? 'text-linho' : 'text-petroleo-escuro'}`}>{titulo}</h2>
            {texto && <div className={`mt-5 max-w-[62ch] text-destaque leading-relaxed ${escuro ? 'text-areia/80' : 'text-grafite-suave'}`}>{texto}</div>}
          </div>
          {lateral}
        </header>
        {children}
        {chamada && (
          <div className={`mt-12 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between ${escuro ? 'border-borda-noite' : 'border-borda'}`}>
            <p className={`text-destaque font-semibold ${escuro ? 'text-linho' : 'text-petroleo-escuro'}`}>{chamada.pergunta}</p>
            <BotaoContato origem={chamada.origem} variante={escuro ? 'claro' : 'secundario'} />
          </div>
        )}
      </div>
    </section>
  )
}
