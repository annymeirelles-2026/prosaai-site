import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { calcular, ENTRADAS_INICIAIS, SUPOSICOES_INICIAIS, type Entradas, type Resultado, type Suposicoes } from '../lib/calculos'

interface Valor {
  entradas: Entradas
  suposicoes: Suposicoes
  resultado: Resultado
  /** true depois que o visitante mexe no painel: o botão de WhatsApp passa a levar os números dele */
  usado: boolean
  mudarEntrada: <K extends keyof Entradas>(chave: K, v: Entradas[K]) => void
  mudarSuposicao: <K extends keyof Suposicoes>(chave: K, v: Suposicoes[K]) => void
  restaurarSuposicoes: () => void
}

const Contexto = createContext<Valor | null>(null)

/** Guarda o diagnóstico só na memória da página. Nada é salvo nem enviado. */
export function ProvedorDiagnostico({ children }: { children: ReactNode }) {
  const [entradas, setEntradas] = useState(ENTRADAS_INICIAIS)
  const [suposicoes, setSuposicoes] = useState(SUPOSICOES_INICIAIS)
  const [usado, setUsado] = useState(false)

  const valor = useMemo<Valor>(() => ({
    entradas,
    suposicoes,
    resultado: calcular(entradas, suposicoes),
    usado,
    mudarEntrada: (chave, v) => { setEntradas((e) => ({ ...e, [chave]: v })); setUsado(true) },
    mudarSuposicao: (chave, v) => { setSuposicoes((s) => ({ ...s, [chave]: v })); setUsado(true) },
    restaurarSuposicoes: () => setSuposicoes(SUPOSICOES_INICIAIS),
  }), [entradas, suposicoes, usado])

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useDiagnostico() {
  const v = useContext(Contexto)
  if (!v) throw new Error('useDiagnostico precisa estar dentro de ProvedorDiagnostico')
  return v
}
