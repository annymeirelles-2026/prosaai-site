import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { BotaoContato } from './BotaoContato'
import { Marca } from './Marca'

const links = [
  { href: '#romana-atendendo', texto: 'A Romana' },
  { href: '#seu-agente', texto: 'Seu agente de IA' },
  { href: '#simulador', texto: 'Simulador' },
  { href: '#painel', texto: 'Quanto você perde' },
  { href: '#perguntas', texto: 'Perguntas' },
]

/** Cabeçalho escuro, de vidro: transparente sobre o topo e com fundo azul profundo ao rolar. */
export function Cabecalho() {
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  const solido = rolou || aberto
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-200 escuro text-linho ${solido ? 'bg-noite/85 shadow-[0_1px_0_rgb(155_231_240/0.15)] backdrop-blur-md' : 'bg-transparent'}`}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-terracota focus:px-4 focus:py-2 focus:text-grafite">Pular para o conteúdo</a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex min-h-11 items-center gap-2.5 text-xl font-bold tracking-tight">
          <Marca claro />
          <span className="whitespace-nowrap max-[400px]:sr-only">Prosa Aí</span>
        </a>
        <nav aria-label="Seções do site" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 transition-colors duration-150 text-linho/80 hover:bg-linho/10 hover:text-linho`}>{l.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
        <BotaoContato origem="cabecalho" texto="Quero conversar" comDiagnostico={false} className="min-h-11! whitespace-nowrap px-4! text-[0.95rem]" />
        <button type="button" className={`grid size-11 place-items-center rounded-full xl:hidden hover:bg-linho/10`} aria-expanded={aberto} aria-controls="menu-celular" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} onClick={() => setAberto((a) => !a)}>
          {aberto ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        </div>
      </div>
      {aberto && (
        <nav id="menu-celular" aria-label="Seções do site" className="border-t border-borda-noite px-5 pb-4 xl:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setAberto(false)} className="flex min-h-12 items-center border-b border-borda-noite text-destaque">{l.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
