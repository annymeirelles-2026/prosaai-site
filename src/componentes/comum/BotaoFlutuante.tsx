import { AnimatePresence, motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { FotoRomana } from './BotaoContato'
import { useEffect, useState } from 'react'
import { useDiagnostico } from '../../contexto/Diagnostico'
import { contato } from '../../lib/contato'
import { config } from '../../config'
import { comOrigem, MENSAGEM_ABERTA, MENSAGEM_PILOTO, mensagemDiagnostico } from '../../lib/whatsapp'

/**
 * Botão de contato fixo no canto, a partir do tablet. No celular ele não aparece: o cabeçalho fixo
 * já leva o botão "Quero conversar" no alto da tela, e uma faixa no pé cobriria o texto.
 * Aparece depois do topo e some quando a chamada final ou outro botão de contato entra na tela.
 */
export function BotaoFlutuante() {
  const { entradas, resultado, usado } = useDiagnostico()
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const aoRolar = () => {
      const final = document.getElementById('conversar')
      const pertoDoFim = final ? final.getBoundingClientRect().top < window.innerHeight : false
      // Some quando outro botão de contato está na tela, para nunca aparecerem dois iguais
      const outroNaTela = Array.from(document.querySelectorAll('[data-chamada]')).some((el) => {
        const r = el.getBoundingClientRect()
        return r.top < window.innerHeight && r.bottom > 0
      })
      setVisivel(window.scrollY > 640 && !pertoDoFim && !outroNaTela)
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  const link = contato(comOrigem(usado ? mensagemDiagnostico(entradas, resultado) : config.pilotoFechado ? MENSAGEM_PILOTO : MENSAGEM_ABERTA, 'flutuante'))
  if (!link) return null

  return (
    <AnimatePresence>
      {visivel && (
        <motion.a
          href={link.href}
          target={link.canal === 'whatsapp' ? '_blank' : undefined}
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-50 hidden items-center sm:inline-flex min-h-14 items-center gap-2 rounded-full bg-turquesa px-5 font-semibold text-noite shadow-[0_10px_30px_-10px_rgb(43_200_218/0.9)] transition-colors hover:bg-turquesa-claro active:scale-95"
        >
          {link.canal === 'whatsapp' ? <FotoRomana tamanho={34} /> : <Mail aria-hidden className="size-5" />}
          {usado ? 'Enviar meus números' : config.pilotoFechado ? 'Quero conversar sobre o piloto' : 'Converse com a Romana'}
        </motion.a>
      )}
    </AnimatePresence>
  )
}
