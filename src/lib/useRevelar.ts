import { useEffect, useRef } from 'react'

/**
 * Faz o bloco subir e aparecer quando entra na tela. No HTML pronto (pré-renderizado)
 * nada fica escondido: a classe só é posta no navegador, e só em blocos que ainda estão abaixo da tela.
 */
export function useRevelar<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
    el.classList.add('revelar')
    const obs = new IntersectionObserver((itens) => {
      for (const i of itens) if (i.isIntersecting) { el.classList.add('visto'); obs.disconnect() }
    }, { rootMargin: '0px 0px -10% 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}
