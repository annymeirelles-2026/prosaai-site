import type { AnchorHTMLAttributes, ComponentProps, ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'

type Variante = 'principal' | 'secundario' | 'claro'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-y-0'

const variantes: Record<Variante, string> = {
  // Turquesa do mar com texto azul profundo (mais de 9:1 de contraste)
  principal: 'bg-turquesa text-noite shadow-[0_8px_24px_-10px_rgb(43_200_218/0.9)] enabled:hover:bg-turquesa-claro [&:is(a)]:hover:bg-turquesa-claro',
  secundario: 'border-2 border-petroleo text-petroleo enabled:hover:bg-petroleo enabled:hover:text-linho [&:is(a)]:hover:bg-petroleo [&:is(a)]:hover:text-linho',
  claro: 'border-2 border-turquesa-claro/40 text-linho enabled:hover:border-linho enabled:hover:bg-linho/10 [&:is(a)]:hover:border-linho',
}

interface Comum { variante?: Variante; carregando?: boolean; icone?: ReactNode; children: ReactNode }

export function Botao({ variante = 'principal', carregando, icone, children, className = '', disabled, ...resto }: Comum & ComponentProps<'button'>) {
  return (
    <button {...resto} disabled={disabled || carregando} aria-busy={carregando || undefined} className={`${base} ${variantes[variante]} ${className}`}>
      {carregando ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : icone}
      {children}
    </button>
  )
}

export function BotaoLink({ variante = 'principal', icone, children, className = '', ...resto }: Omit<Comum, 'carregando'> & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...resto} className={`${base} ${variantes[variante]} ${className}`}>
      {icone}
      {children}
    </a>
  )
}
