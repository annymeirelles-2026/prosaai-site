import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft } from 'lucide-react'
import '@fontsource-variable/schibsted-grotesk'
import './index.css'
import { Financas } from './componentes/Financas'
import { Marca } from './componentes/comum/Marca'
import { Rodape } from './componentes/comum/Rodape'
import { ProvedorDiagnostico } from './contexto/Diagnostico'

/** Página à parte com as ferramentas financeiras (preço do serviço, caixa do mês e planilhas). */
function PaginaFerramentas() {
  return (
    <ProvedorDiagnostico>
      <header className="escuro fundo-mar relative overflow-hidden text-linho">
        <div aria-hidden className="fundo-grade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="/" className="flex min-h-11 items-center gap-2.5 text-xl font-bold tracking-tight"><Marca claro />Prosa Aí</a>
          <a href="/" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-linho/85 hover:bg-linho/10 hover:text-linho"><ArrowLeft aria-hidden className="size-4" />Voltar ao início</a>
        </div>
        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-8 sm:px-8">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-turquesa-claro/80">grátis · sem cadastro</p>
          <h1 className="mt-3 max-w-3xl text-titulo-2 font-extrabold">Ferramentas financeiras para quem trabalha sozinho.</h1>
        </div>
      </header>
      <main id="conteudo">
        <Financas />
      </main>
      <Rodape />
    </ProvedorDiagnostico>
  )
}

createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <PaginaFerramentas />
  </StrictMode>,
)
