import { animate, useReducedMotion } from 'framer-motion'
import { Clock, HandCoins, TrendingUp, Wallet } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import type { Resultado } from '../../lib/calculos'
import { numero, reais } from '../../lib/formatar'

function NumeroAnimado({ valor, formatar }: { valor: number; formatar: (v: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const anterior = useRef(valor)
  const reduzir = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduzir) { el.textContent = formatar(valor); anterior.current = valor; return }
    const controle = animate(anterior.current, valor, {
      duration: 0.45,
      ease: 'easeOut',
      onUpdate: (v) => { el.textContent = formatar(v) },
    })
    anterior.current = valor
    return () => controle.stop()
  }, [valor, formatar, reduzir])
  return <span ref={ref}>{formatar(valor)}</span>
}

function Cartao({ icone, titulo, valor, formatar, nota, negativo }: { icone: ReactNode; titulo: string; valor: number; formatar: (v: number) => string; nota: string; negativo?: boolean }) {
  return (
    <div className={`rounded-cartao border bg-white p-5 shadow-[0_1px_2px_rgb(30_36_43/0.06)] ${negativo ? 'border-terracota' : 'border-borda'}`}>
      <p className="flex items-center gap-2 text-legenda font-semibold text-grafite-suave">{icone}{titulo}</p>
      <p className={`mt-2 text-[1.9rem] font-semibold leading-none ${negativo ? 'text-terracota-texto' : 'text-petroleo-escuro'}`} aria-live="polite">
        <NumeroAnimado valor={valor} formatar={formatar} />
      </p>
      <p className="mt-2 text-legenda text-grafite-suave">{nota}</p>
    </div>
  )
}

const horas = (v: number) => `${numero(v)} h`

export function Indicadores({ r }: { r: Resultado }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Cartao icone={<Clock aria-hidden className="size-4" />} titulo="Horas liberadas por mês" valor={r.horasLiberadas} formatar={horas} nota="Tempo da equipe que deixa de ir para respostas repetidas." />
      <Cartao
        icone={<Wallet aria-hidden className="size-4" />}
        titulo="Economia no custo do atendimento"
        valor={r.economiaMensal}
        formatar={reais}
        negativo={r.economiaMensal < 0}
        nota={r.economiaMensal < 0 ? 'Com esses números, a mensalidade passa o valor das horas liberadas.' : 'Horas liberadas × custo da hora, menos a mensalidade.'}
      />
      <Cartao icone={<HandCoins aria-hidden className="size-4" />} titulo="Receita recuperada por mês" valor={r.receitaRecuperada} formatar={reais} nota="Vendas de quem desistiria esperando resposta." />
      <Cartao icone={<TrendingUp aria-hidden className="size-4" />} titulo="Ganho mensal estimado" valor={r.ganhoMensal} formatar={reais} negativo={r.ganhoMensal < 0} nota={r.mesRetorno ? `A implantação se paga no mês ${r.mesRetorno}.` : 'A implantação não se paga em 12 meses com esses números.'} />
    </div>
  )
}
