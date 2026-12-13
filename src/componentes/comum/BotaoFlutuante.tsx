import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDiagnostico } from '../../contexto/Diagnostico'
import { contato } from '../../lib/contato'
import { MENSAGEM_PADRAO, mensagemDiagnostico } from '../../lib/whatsapp'

/** Botão de WhatsApp fixo no canto. Some enquanto o número não estiver configurado em src/config.ts. */
export function BotaoFlutuante() {
  const { entradas, resultado, usado } = useDiagnostico()
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 480)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  const link = contato(usado ? mensagemDiagnostico(entradas, resultado) : MENSAGEM_PADRAO)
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
          className="fixed bottom-5 right-5 z-50 inline-flex min-h-14 items-center gap-2 rounded-full bg-petroleo px-5 font-semibold text-white shadow-[0_1px_2px_rgb(30_36_43/0.06)] transition-colors hover:bg-petroleo-escuro active:scale-95"
        >
          {link.canal === 'whatsapp' ? <MessageCircle aria-hidden className="size-5" /> : <Mail aria-hidden className="size-5" />}
          {usado ? 'Enviar meu diagnóstico' : link.canal === 'whatsapp' ? 'Conversar no WhatsApp' : 'Falar com a Prosa Aí'}
        </motion.a>
      )}
    </AnimatePresence>
  )
}
