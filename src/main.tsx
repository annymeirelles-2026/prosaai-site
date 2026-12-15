import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/schibsted-grotesk'
import './index.css'
import App from './App'

const raiz = document.getElementById('raiz')!
const pagina = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Com a página já montada no build (pré-renderização), o React só "liga" os botões; sem ela, monta do zero.
if (raiz.hasChildNodes()) hydrateRoot(raiz, pagina)
else createRoot(raiz).render(pagina)
