import { AnimatePresence, motion } from 'framer-motion'
import { BellRing, BookOpen, CalendarCheck, Database, MessageSquareDashed, PauseCircle, ShieldCheck, UserRound } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { segmentos, type Pergunta, type TipoBastidor } from '../../dados/simulador'
import { Secao } from '../comum/Secao'

const icones: Record<TipoBastidor, ReactNode> = {
  base: <BookOpen aria-hidden className="size-4" />,
  agenda: <CalendarCheck aria-hidden className="size-4" />,
  banco: <Database aria-hidden className="size-4" />,
  aviso: <BellRing aria-hidden className="size-4" />,
  pessoa: <UserRound aria-hidden className="size-4" />,
  pausa: <PauseCircle aria-hidden className="size-4" />,
  consentimento: <ShieldCheck aria-hidden className="size-4" />,
}

export function SimuladorRomana() {
  const [segId, setSegId] = useState(segmentos[0].id)
  const [escolhida, setEscolhida] = useState<Pergunta | null>(null)
  const seg = segmentos.find((s) => s.id === segId)!

  return (
    <Secao
      id="simulador"
      chamada={{ pergunta: 'Quer a Romana no WhatsApp do seu negócio?', origem: 'simulador' }}
      titulo="Converse com a Romana: escolha um negócio e faça uma pergunta."
      texto={<p>A Romana é a agente de atendimento da Prosa Aí. Aqui ela responde com roteiros prontos, escritos para mostrar o comportamento: nenhuma inteligência artificial é chamada nesta página e os negócios são fictícios.</p>}
    >
      <div role="tablist" aria-label="Tipo de negócio" className="mb-6 flex flex-wrap gap-2">
        {segmentos.map((s) => (
          <button
            key={s.id}
            role="tab"
            type="button"
            id={`aba-${s.id}`}
            aria-selected={s.id === segId}
            aria-controls="painel-simulador"
            onClick={() => { setSegId(s.id); setEscolhida(null) }}
            className={`min-h-11 rounded-full border-2 px-5 font-semibold transition-colors duration-150 ${s.id === segId ? 'border-petroleo bg-petroleo text-white' : 'border-borda bg-white text-grafite hover:border-petroleo hover:text-petroleo'}`}
          >
            {s.nome}
          </button>
        ))}
      </div>

      <div id="painel-simulador" role="tabpanel" aria-labelledby={`aba-${segId}`} className="grid gap-6 lg:grid-cols-[1fr_1.15fr_0.95fr]">
        {/* Perguntas */}
        <div>
          <p className="mb-4 text-titulo-3 font-bold text-petroleo-escuro">{seg.negocio}</p>
          <p className="mb-2 text-sm font-semibold text-grafite-suave">Toque numa pergunta</p>
          <ul className="space-y-2">
            {seg.perguntas.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  aria-pressed={escolhida?.id === p.id}
                  onClick={() => setEscolhida(p)}
                  className={`flex min-h-12 w-full items-center rounded-xl border-2 px-4 py-2 text-left transition-[border-color,background-color] duration-150 active:scale-[0.99] ${escolhida?.id === p.id ? 'border-petroleo bg-petroleo-claro text-petroleo-escuro' : 'border-borda bg-white hover:border-petroleo'}`}
                >
                  {p.pergunta}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Conversa */}
        <div className="flex min-h-[20rem] flex-col rounded-cartao border border-borda bg-[#ECE5DA] p-4" aria-live="polite">
          <p className="mb-3 text-center text-xs font-semibold text-grafite-suave">Demonstração, com respostas prontas</p>
          <AnimatePresence mode="wait">
            {escolhida ? (
              <motion.div key={escolhida.id} className="flex flex-1 flex-col gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-[#D9F2DF] px-3.5 py-2"><span className="sr-only">Cliente: </span>{escolhida.pergunta}</motion.p>
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="max-w-[90%] self-start rounded-2xl rounded-bl-sm bg-white px-3.5 py-2"><span className="sr-only">Romana: </span>{escolhida.resposta}</motion.p>
                {escolhida.passaParaPessoa && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-auto self-center rounded-full bg-terracota-claro px-3 py-1 text-legenda font-semibold text-terracota-texto">Conversa passada para uma pessoa</motion.p>
                )}
              </motion.div>
            ) : (
              <motion.div key="vazio" className="grid flex-1 place-items-center text-center text-grafite-suave" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div>
                  <MessageSquareDashed aria-hidden className="mx-auto mb-2 size-8 text-cinza-linha" />
                  <p>Escolha uma pergunta para ver a resposta.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bastidores */}
        <div className="escuro rounded-cartao bg-noite p-5 text-areia">
          <p className="mb-1 font-semibold text-linho">Nos bastidores</p>
          <p className="mb-4 text-legenda text-areia/75">O que o fluxo WhatsApp + n8n + IA faria de verdade nessa conversa.</p>
          {escolhida ? (
            <ol className="space-y-3">
              {escolhida.bastidores.map((b, i) => (
                <motion.li key={b.texto} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.3 }} className="flex items-start gap-3">
                  <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full ${b.tipo === 'pessoa' || b.tipo === 'pausa' || b.tipo === 'consentimento' ? 'bg-terracota text-grafite' : 'bg-petroleo text-linho'}`}>{icones[b.tipo]}</span>
                  <span className="text-legenda">{b.texto}</span>
                </motion.li>
              ))}
            </ol>
          ) : (
            <p className="rounded-lg border border-dashed border-areia/30 p-4 text-legenda text-areia/70">Os passos aparecem aqui quando você escolher uma pergunta.</p>
          )}
        </div>
      </div>
    </Secao>
  )
}
