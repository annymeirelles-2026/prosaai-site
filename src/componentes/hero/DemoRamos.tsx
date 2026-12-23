import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Pause, Play, RotateCcw, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'
import { minutos, RAMOS_DO_SITE, ramos as todosRamos, type Ramo } from '../../dados/ramos'
import { BalaoWhatsApp, Digitando, EtiquetaDia, TelaWhatsApp } from '../comum/TelaWhatsApp'

const ramos = todosRamos.filter((r) => RAMOS_DO_SITE.includes(r.id))

const RITMO_MS = 2000

/** Faixa de 24 horas: expediente claro, horário fechado escuro, pontos onde cada mensagem chegou. */
function Faixa24h({ ramo, mostradas }: { ramo: Ramo; mostradas: number }) {
  const [ini, fim] = ramo.expediente
  const pontos = ramo.mensagens.map((m, i) => ({ ...m, i })).filter((m) => !m.dia)
  return (
    <div aria-hidden>
      <div className="mb-2 flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-wider text-turquesa-claro/80">
        <span>linha do tempo · 24h</span>
        <span className="flex items-center gap-3"><span className="flex items-center gap-1"><span className="size-2 rounded-full bg-linho" />cliente</span><span className="flex items-center gap-1"><span className="size-2 rounded-full bg-terracota" />Romana</span></span>
      </div>
      <div className="relative h-9 overflow-hidden rounded-full bg-[#03172A] ring-1 ring-borda-noite">
        <div className="absolute inset-y-0 bg-gradient-to-r from-petroleo to-[#0B7AA8]" style={{ left: `${(ini / 24) * 100}%`, width: `${((fim - ini) / 24) * 100}%` }} />
        <span className="absolute top-1/2 -translate-y-1/2 pl-3 text-[0.7rem] text-areia/60">fechado</span>
        <span className="absolute top-1/2 -translate-y-1/2 pl-3 text-[0.7rem] text-linho/85" style={{ left: `${(ini / 24) * 100}%` }}>aberto</span>
        {pontos.map((p) => (
          <motion.span
            key={`${ramo.id}-${p.i}`}
            className={`absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#03172A] ${p.autor === 'cliente' ? 'bg-linho' : 'bg-terracota'}`}
            style={{ left: `${(minutos(p.hora) / 1440) * 100}%` }}
            initial={false}
            animate={{ opacity: p.i < mostradas ? 1 : 0.15, scale: p.i < mostradas ? 1 : 0.6 }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[0.68rem] text-areia/50">
        {['0h', '6h', '12h', '18h', '24h'].map((h) => <span key={h}>{h}</span>)}
      </div>
    </div>
  )
}

/** Demonstração com três ramos, numa tela de WhatsApp. Cada cena é uma conversa de exemplo, com pessoas e negócios inventados. */
export function DemoRamos() {
  const reduzir = useReducedMotion()
  const [ramoId, setRamoId] = useState<Ramo['id']>('pousada')
  const ramo = ramos.find((r) => r.id === ramoId)!
  const total = ramo.mensagens.length
  const [mostradas, setMostradas] = useState(reduzir ? total : 1)
  const [pausado, setPausado] = useState(false)
  const terminou = mostradas >= total
  const proxima = ramo.mensagens[mostradas]
  const digitando = !terminou && !pausado && proxima?.autor === 'romana' && !proxima?.dia
  const ultima = ramo.mensagens[Math.max(0, mostradas - 1)]

  useEffect(() => {
    if (reduzir) { setMostradas(total); return }
    if (pausado || terminou) return
    const t = setTimeout(() => setMostradas((n) => Math.min(total, n + 1)), RITMO_MS)
    return () => clearTimeout(t)
  }, [mostradas, pausado, terminou, reduzir, total])

  const trocar = (id: Ramo['id']) => { setRamoId(id); setMostradas(reduzir ? ramos.find((r) => r.id === id)!.mensagens.length : 1); setPausado(false) }
  const bastidores = ramo.mensagens.slice(0, mostradas).filter((m) => m.bastidor)
  const horaInicio = minutos(ramo.mensagens[0].hora) / 60
  const foraDoHorario = horaInicio < ramo.expediente[0] || horaInicio >= ramo.expediente[1]

  return (
    <div>
      {ramos.length > 1 && (
        <div role="tablist" aria-label="Escolha um tipo de negócio" className="mb-6 flex flex-wrap justify-center gap-2 md:justify-start">
          {ramos.map((r) => (
            <button
              key={r.id}
              role="tab"
              type="button"
              aria-selected={r.id === ramoId}
              aria-controls="cena-ramo"
              onClick={() => trocar(r.id)}
              className={`min-h-11 rounded-full px-4 text-[0.92rem] font-semibold transition-colors duration-150 ${r.id === ramoId ? 'bg-turquesa text-noite shadow-[0_0_24px_-4px_rgb(43_200_218/0.8)]' : 'text-areia/85 ring-1 ring-borda-noite hover:bg-linho/10 hover:text-linho'}`}
            >
              {r.nome}
            </button>
          ))}
        </div>
      )}

      <div id="cena-ramo" role={ramos.length > 1 ? 'tabpanel' : undefined} className="grid items-start gap-8 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <div className="relative">
          {/* brilho atrás do celular */}
          <div aria-hidden className="absolute inset-x-6 top-10 h-3/4 rounded-full bg-turquesa/30 blur-3xl" />
          <div className="relative">
            <TelaWhatsApp negocio={ramo.negocio} hora={ultima.hora} status={digitando ? 'digitando…' : 'online'} rotulo={`Conversa de exemplo no WhatsApp: ${ramo.resumo}`}>
              <div className="flex flex-col gap-1.5" aria-live="polite">
                <AnimatePresence initial={false} mode="popLayout">
                  {ramo.mensagens.slice(0, mostradas).map((m, i) => (
                    <motion.div key={`${ramo.id}-${i}`} layout initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="flex flex-col">
                      {m.dia && (i === 0 || ramo.mensagens[i - 1].dia !== m.dia) && <EtiquetaDia>{m.dia}</EtiquetaDia>}
                      <BalaoWhatsApp
                        lado={m.autor === 'cliente' ? 'saida' : 'entrada'}
                        hora={m.hora}
                        equipe={m.autor === 'equipe'}
                        quem={m.autor === 'cliente' ? 'Cliente' : m.autor === 'equipe' ? `Pessoa da equipe, ${ramo.negocio}` : 'Romana'}
                      >
                        {m.texto}
                      </BalaoWhatsApp>
                    </motion.div>
                  ))}
                  {digitando && <motion.div key="digitando" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Digitando /></motion.div>}
                </AnimatePresence>
              </div>
            </TelaWhatsApp>
            {/* selos flutuantes, só em telas largas */}
            {foraDoHorario && (
              <span aria-hidden className="vidro flutuar absolute -left-12 top-32 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-linho xl:flex">
                <Moon className="size-4 text-turquesa" />Chegou às {ramo.mensagens[0].hora}, com tudo fechado
              </span>
            )}
            <span aria-hidden className="vidro flutuar absolute -right-10 bottom-32 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-linho [animation-delay:1.2s] xl:flex">
              <Zap className="size-4 text-terracota" />Respondeu no mesmo minuto
            </span>
          </div>
        </div>

        {/* bastidores, como um terminal */}
        <div className="flex flex-col gap-5">
          <div className="vidro overflow-hidden rounded-2xl">
            <div className="flex items-center gap-2 border-b border-turquesa/15 px-4 py-2.5">
              <span aria-hidden className="flex gap-1.5"><span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" /></span>
              <p className="ml-2 font-mono text-[0.72rem] text-turquesa-claro/80">nos bastidores · o que o agente faz</p>
            </div>
            <ul className="min-h-[9.5rem] space-y-2.5 px-4 py-4 font-mono text-[0.8rem] leading-relaxed text-areia/90">
              {bastidores.length === 0 && <li className="text-areia/55">aguardando a primeira mensagem<span className="animate-pulse">_</span></li>}
              {bastidores.map((m) => (
                <motion.li key={m.bastidor} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex gap-2">
                  <span className="shrink-0 text-turquesa">✓ {m.hora}</span><span>{m.bastidor}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <Faixa24h ramo={ramo} mostradas={mostradas} />
          <div className="flex items-center gap-3">
            {!reduzir && (
              <>
                <button type="button" onClick={() => setPausado((p) => !p)} disabled={terminou} className="grid size-11 shrink-0 place-items-center rounded-full text-linho ring-1 ring-borda-noite hover:bg-linho/10 disabled:opacity-40" aria-label={pausado ? 'Continuar conversa' : 'Pausar conversa'}>
                  {pausado ? <Play aria-hidden className="size-5" /> : <Pause aria-hidden className="size-5" />}
                </button>
                <button type="button" onClick={() => { setMostradas(1); setPausado(false) }} className="grid size-11 shrink-0 place-items-center rounded-full text-linho ring-1 ring-borda-noite hover:bg-linho/10" aria-label="Recomeçar conversa">
                  <RotateCcw aria-hidden className="size-5" />
                </button>
              </>
            )}
            <p className="text-[0.82rem] leading-snug text-areia/65">{ramo.resumo} Conversa de exemplo, com negócio e pessoas inventados.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
