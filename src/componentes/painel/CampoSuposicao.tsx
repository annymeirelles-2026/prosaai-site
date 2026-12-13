import { useId } from 'react'

interface Props {
  rotulo: string
  explicacao: string
  valor: number
  unidade: string
  min: number
  max: number
  passo: number
  aoMudar: (v: number) => void
}

/** Campo numérico para uma suposição ajustável. Valores fora da faixa são corrigidos ao sair do campo. */
export function CampoSuposicao({ rotulo, explicacao, valor, unidade, min, max, passo, aoMudar }: Props) {
  const id = useId()
  return (
    <div className="rounded-xl border border-borda bg-linho p-4">
      <label htmlFor={id} className="block font-semibold text-grafite">{rotulo}</label>
      <p id={`${id}-exp`} className="mt-1 text-legenda text-grafite-suave">{explicacao}</p>
      <div className="mt-3 flex items-center gap-2">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={passo}
          value={Number.isFinite(valor) ? valor : ''}
          aria-describedby={`${id}-exp`}
          onChange={(e) => aoMudar(e.target.value === '' ? NaN : Number(e.target.value))}
          onBlur={() => aoMudar(Math.min(max, Math.max(min, Number.isFinite(valor) ? valor : min)))}
          className="min-h-11 w-28 rounded-lg border-2 border-cinza-linha bg-white px-3 text-right transition-colors hover:border-petroleo focus:border-petroleo"
        />
        <span className="text-grafite-suave">{unidade}</span>
      </div>
    </div>
  )
}
