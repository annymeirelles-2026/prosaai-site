import { useId } from 'react'

interface Props {
  rotulo: string
  ajuda?: string
  valor: number
  /** Quando há passos irregulares (ex.: tempos), o controle anda pelo índice desta lista */
  passos?: number[]
  min?: number
  max?: number
  passo?: number
  formatar: (v: number) => string
  aoMudar: (v: number) => void
}

export function ControleDeslizante({ rotulo, ajuda, valor, passos, min = 0, max = 100, passo = 1, formatar, aoMudar }: Props) {
  const id = useId()
  const indice = passos ? Math.max(0, passos.findIndex((p) => p >= valor)) : 0
  const atual = passos ? indice : valor
  const vMin = passos ? 0 : min
  const vMax = passos ? passos.length - 1 : max
  const preenchido = ((atual - vMin) / (vMax - vMin || 1)) * 100

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-semibold text-grafite">{rotulo}</label>
        <output htmlFor={id} className="text-destaque font-semibold text-petroleo">{formatar(valor)}</output>
      </div>
      {ajuda && <p id={`${id}-ajuda`} className="text-legenda text-grafite-suave">{ajuda}</p>}
      <input
        id={id}
        type="range"
        className="deslizante"
        min={vMin}
        max={vMax}
        step={passos ? 1 : passo}
        value={atual}
        aria-valuetext={formatar(valor)}
        aria-describedby={ajuda ? `${id}-ajuda` : undefined}
        style={{ ['--preenchido' as string]: `${preenchido}%` }}
        onChange={(e) => {
          const n = Number(e.target.value)
          aoMudar(passos ? passos[n] : n)
        }}
      />
    </div>
  )
}
