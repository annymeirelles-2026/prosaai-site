import { useState } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { projetar, type Resultado } from '../../lib/calculos'
import { reais } from '../../lib/formatar'
import { cores } from '../../lib/paleta'

const compacto = new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 })

/** Resultado acumulado (receita das conversas − custo do atendimento), manual × com agente. */
export default function GraficoProjecao({ r, implantacao }: { r: Resultado; implantacao: number }) {
  const [meses, setMeses] = useState<6 | 12>(12)
  const dados = projetar(r, implantacao, meses)
  const ultimo = dados[dados.length - 1]

  return (
    <div className="rounded-cartao border border-borda bg-white p-4 shadow-[0_1px_2px_rgb(30_36_43/0.06)] sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-titulo-3 font-semibold text-petroleo-escuro">Resultado acumulado do atendimento</h3>
          <p className="text-legenda text-grafite-suave">Receita das conversas menos o custo do atendimento, somados mês a mês. A implantação entra no mês 1.</p>
        </div>
        <div role="group" aria-label="Período da projeção" className="inline-flex rounded-full border-2 border-petroleo p-0.5">
          {([6, 12] as const).map((m) => (
            <button key={m} type="button" aria-pressed={meses === m} onClick={() => setMeses(m)} className={`min-h-10 rounded-full px-4 text-legenda font-semibold transition-colors duration-150 ${meses === m ? 'bg-petroleo text-white' : 'text-petroleo hover:bg-petroleo-claro'}`}>
              {m} meses
            </button>
          ))}
        </div>
      </div>
      <div className="h-72 w-full" role="img" aria-label={`Em ${meses} meses: atendimento manual ${reais(ultimo.manual)}, com agente ${reais(ultimo.agente)}.`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={dados} margin={{ top: 8, right: 12, bottom: 4, left: 4 }}>
            <CartesianGrid stroke={cores.areia} vertical={false} />
            <XAxis dataKey="mes" tickFormatter={(m) => `M${m}`} stroke={cores.cinzaLinha} tick={{ fontSize: 13 }} tickLine={false} />
            <YAxis tickFormatter={(v) => `R$ ${compacto.format(v)}`} stroke={cores.cinzaLinha} tick={{ fontSize: 12 }} width={88} tickLine={false} axisLine={false} />
            <ReferenceLine y={0} stroke={cores.cinzaLinha} />
            <Tooltip
              formatter={(v) => reais(Number(v))}
              labelFormatter={(m) => `Mês ${m}`}
              contentStyle={{ borderRadius: 10, border: `1px solid ${cores.areia}`, fontFamily: 'inherit' }}
            />
            <Legend wrapperStyle={{ fontSize: 14 }} />
            <Line type="monotone" dataKey="manual" name="Atendimento manual" stroke={cores.cinzaLinha} strokeWidth={2.5} strokeDasharray="6 4" dot={false} activeDot={{ r: 5 }} />
            <Line type="monotone" dataKey="agente" name="Com agente Prosa Aí (24 horas)" stroke={cores.petroleo} strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-legenda text-grafite-suave">
        Em {meses} meses: <strong className="text-grafite">{reais(ultimo.agente - ultimo.manual)}</strong> de diferença a favor {ultimo.agente >= ultimo.manual ? 'do agente' : 'do atendimento manual'}.
      </p>
    </div>
  )
}
