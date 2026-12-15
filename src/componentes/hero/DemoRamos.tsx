import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { minutos, RAMOS_DO_SITE, ramos as todosRamos, type Mensagem, type Ramo } from '../../dados/ramos'

const ramos = todosRamos.filter((r) => RAMOS_DO_SITE.includes(r.id))

const RITMO_MS = 1900

function Balao({ m, ramo }: { m: Mensagem; ramo: Ramo }) {
  const daCliente = m.autor === 'cliente'
  const estilo = daCliente
    ? 'self-end rounded-br-md bg-[#DCF1E1]'
    : m.autor === 'equipe'
      ? 'self-start rounded-bl-md border-2 border-terracota bg-white'
      : 'self-start rounded-bl-md bg-white'
  const quem = daCliente ? 'Cliente' : m.autor === 'equipe' ? `Pessoa da equipe, ${ramo.negocio}` : 'Romana'
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`max-w-[86%] rounded-2xl px-3.5 py-2 text-[0.94rem] leading-snug text-grafite shadow-[0_1px_1px_rgb(0_0_0/0.08)] ${estilo}`}
    >
      {m.dia && <span className="mb-1 block text-xs font-semibold text-terracota-texto">{m.dia}</span>}
      {m.autor === 'equipe' && <span className="mb-1 block text-xs font-semibold text-terracota-texto">Equipe</span>}
      <span className="sr-only">{quem}, às {m.hora}: </span>
      {m.texto}
      <span aria-hidden className="mt-1 block text-right text-[0.7rem] text-cinza-linha">{m.hora}</span>
    </motion.li>
  )
}

/** Faixa de 24 horas: expediente claro, horário fechado escuro, pontos onde cada mensagem chegou. */
function Faixa24h({ ramo, mostradas }: { ramo: Ramo; mostradas: number }) {
  const [ini, fim] = ramo.expediente
  const pontos = ramo.mensagens.map((m, i) => ({ ...m, i })).filter((m) => !m.dia)
  return (
    <div className="mt-6" aria-hidden>
      <div className="relative h-10 overflow-hidden rounded-full bg-[#081C1B] ring-1 ring-borda-noite">
        <div className="absolute inset-y-0 bg-petroleo" style={{ left: `${(ini / 24) * 100}%`, width: `${((fim - ini) / 24) * 100}%` }} />
        <span className="absolute top-1/2 -translate-y-1/2 pl-3 text-xs text-areia/60">fechado</span>
        <span className="absolute top-1/2 -translate-y-1/2 pl-3 text-xs text-linho/80" style={{ left: `${(ini / 24) * 100}%` }}>aberto, com equipe</span>
        {pontos.map((p) => (
          <motion.span
            key={`${ramo.id}-${p.i}`}
            className={`absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#081C1B] ${p.autor === 'cliente' ? 'bg-linho' : 'bg-terracota'}`}
            style={{ left: `${(minutos(p.hora) / 1440) * 100}%` }}
            initial={false}
            animate={{ opacity: p.i < mostradas ? 1 : 0.15, scale: p.i < mostradas ? 1 : 0.6 }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-areia/60">
        {['0h', '6h', '12h', '18h', '24h'].map((h) => <span key={h}>{h}</span>)}
      </div>
    </div>
  )
}

/** Demonstração com três ramos. Cada cena é uma conversa de exemplo, com pessoas e negócios inventados. */
export function DemoRamos() {
  const reduzir = useReducedMotion()
  const [ramoId, setRamoId] = useState<Ramo['id']>('pousada')
  const ramo = ramos.find((r) => r.id === ramoId)!
  const total = ramo.mensagens.length
  const [mostradas, setMostradas] = useState(reduzir ? total : 1)
  const [pausado, setPausado] = useState(false)
  const terminou = mostradas >= total
  const proxima = ramo.mensagens[mostradas]
  const digitando = !terminou && !pausado && proxima?.autor !== 'cliente' && !proxima?.dia

  useEffect(() => {
    if (reduzir) { setMostradas(total); return }
    if (pausado || terminou) return
    const t = setTimeout(() => setMostradas((n) => Math.min(total, n + 1)), RITMO_MS)
    return () => clearTimeout(t)
  }, [mostradas, pausado, terminou, reduzir, total])

  const trocar = (id: Ramo['id']) => { setRamoId(id); setMostradas(reduzir ? ramos.find((r) => r.id === id)!.mensagens.length : 1); setPausado(false) }
  const bastidores = ramo.mensagens.slice(0, mostradas).filter((m) => m.bastidor)

  return (
    <div>
      {ramos.length > 1 && <div role="tablist" aria-label="Escolha um tipo de negócio" className="mb-5 flex flex-wrap gap-2">
        {ramos.map((r) => (
          <button
            key={r.id}
            role="tab"
            type="button"
            aria-selected={r.id === ramoId}
            aria-controls="cena-ramo"
            onClick={() => trocar(r.id)}
            className={`min-h-11 rounded-full px-4 text-[0.95rem] font-semibold transition-colors duration-150 ${r.id === ramoId ? 'bg-linho text-noite' : 'text-areia/80 ring-1 ring-borda-noite hover:bg-linho/10 hover:text-linho'}`}
          >
            {r.nome}
          </button>
        ))}
      </div>}

      <div id="cena-ramo" role={ramos.length > 1 ? 'tabpanel' : undefined} className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_13rem]">
        <figure className="overflow-hidden rounded-[1.75rem] bg-[#EAE3D7] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] ring-1 ring-black/10">
          <div className="flex items-center gap-3 bg-petroleo px-4 py-3 text-linho">
            <span aria-hidden className="grid size-9 place-items-center rounded-full bg-terracota font-bold text-grafite">R</span>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-semibold">{ramo.negocio}</p>
              <p className="text-xs text-linho/75" aria-live="polite">{digitando ? 'Romana digitando…' : 'Romana, assistente virtual'}</p>
            </div>
          </div>
          <ol className="flex h-[23rem] flex-col justify-end gap-2 overflow-hidden px-3 py-4" aria-live="polite">
            <AnimatePresence initial={false} mode="popLayout">
              {ramo.mensagens.slice(0, mostradas).map((m, i) => <Balao key={`${ramo.id}-${i}`} m={m} ramo={ramo} />)}
            </AnimatePresence>
          </ol>
          <figcaption className="sr-only">Conversa de exemplo: {ramo.resumo}</figcaption>
        </figure>

        <div className="flex flex-col">
          <p className="mb-3 text-sm font-semibold text-linho">Nos bastidores</p>
          <ul className="space-y-3 text-sm text-areia/80">
            {bastidores.length === 0 && <li className="text-areia/60">Esperando a primeira mensagem.</li>}
            {bastidores.map((m) => (
              <motion.li key={m.bastidor} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex gap-2">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-terracota" />{m.bastidor}
              </motion.li>
            ))}
          </ul>
          {!reduzir && (
            <div className="mt-auto flex gap-1 pt-4">
              <button type="button" onClick={() => setPausado((p) => !p)} disabled={terminou} className="grid size-11 place-items-center rounded-full text-linho ring-1 ring-borda-noite hover:bg-linho/10 disabled:opacity-40" aria-label={pausado ? 'Continuar conversa' : 'Pausar conversa'}>
                {pausado ? <Play aria-hidden className="size-5" /> : <Pause aria-hidden className="size-5" />}
              </button>
              <button type="button" onClick={() => { setMostradas(1); setPausado(false) }} className="grid size-11 place-items-center rounded-full text-linho ring-1 ring-borda-noite hover:bg-linho/10" aria-label="Recomeçar conversa">
                <RotateCcw aria-hidden className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      <Faixa24h ramo={ramo} mostradas={mostradas} />
      <p className="mt-3 text-sm text-areia/70">{ramo.resumo} Conversa de exemplo, com negócio e pessoas inventados.</p>
    </div>
  )
}
