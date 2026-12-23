import { AnimatePresence, motion } from 'framer-motion'
import { BellRing, BookOpen, CalendarCheck, Database, PauseCircle, ShieldCheck, UserRound } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { segmentos, type Pergunta, type TipoBastidor } from '../../dados/simulador'
import { Secao } from '../comum/Secao'
import { BalaoWhatsApp, Digitando, EtiquetaDia, TelaWhatsApp } from '../comum/TelaWhatsApp'

const icones: Record<TipoBastidor, ReactNode> = {
  base: <BookOpen aria-hidden className="size-4" />,
  agenda: <CalendarCheck aria-hidden className="size-4" />,
  banco: <Database aria-hidden className="size-4" />,
  aviso: <BellRing aria-hidden className="size-4" />,
  pessoa: <UserRound aria-hidden className="size-4" />,
  pausa: <PauseCircle aria-hidden className="size-4" />,
  consentimento: <ShieldCheck aria-hidden className="size-4" />,
}

const horaAgora = () => {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

/** Simulador em tela de WhatsApp: a pessoa toca numa pergunta e vê a Romana responder. Respostas prontas, sem IA. */
export function SimuladorRomana() {
  const [segId, setSegId] = useState(segmentos[0].id)
  const [historico, setHistorico] = useState<{ p: Pergunta; hora: string }[]>([])
  const [respondendo, setRespondendo] = useState(false)
  const seg = segmentos.find((s) => s.id === segId)!
  const ultima = historico.at(-1)?.p ?? null

  useEffect(() => {
    if (!respondendo) return
    const t = setTimeout(() => setRespondendo(false), 900)
    return () => clearTimeout(t)
  }, [respondendo, historico.length])

  const perguntar = (p: Pergunta) => { setHistorico((h) => [...h, { p, hora: horaAgora() }].slice(-3)); setRespondendo(true) }
  const trocar = (id: string) => { setSegId(id); setHistorico([]); setRespondendo(false) }

  const rodape = (
    <div className="bg-[#F6F3EF] px-2.5 pb-4 pt-2.5">
      <p className="mb-2 px-1 text-[0.72rem] font-semibold text-[#54656F]">Toque numa pergunta</p>
      <ul className="flex flex-wrap gap-1.5">
        {seg.perguntas.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => perguntar(p)}
              disabled={respondendo}
              className="min-h-10 rounded-full border border-[#D1D7DB] bg-white px-3 py-1.5 text-left text-[0.8rem] font-medium text-[#008069] shadow-[0_1px_0.5px_rgb(11_20_26/0.1)] transition-colors hover:bg-[#E7FCE3] disabled:opacity-60"
            >
              {p.pergunta}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <Secao
      id="simulador"
      fundo="noite"
      chamada={{ pergunta: 'Quer a Romana no WhatsApp do seu negócio?', origem: 'simulador' }}
      titulo="Converse com a Romana."
      texto={<p>Escolha um tipo de negócio e toque numa pergunta, como faria um cliente. Aqui as respostas são roteiros prontos, para mostrar como ela se comporta: nenhuma inteligência artificial é chamada nesta página e os negócios são fictícios.</p>}
    >
      <div role="tablist" aria-label="Tipo de negócio" className="mb-8 flex flex-wrap gap-2">
        {segmentos.map((s) => (
          <button
            key={s.id}
            role="tab"
            type="button"
            id={`aba-${s.id}`}
            aria-selected={s.id === segId}
            aria-controls="painel-simulador"
            onClick={() => trocar(s.id)}
            className={`min-h-11 rounded-full px-5 font-semibold transition-colors duration-150 ${s.id === segId ? 'bg-turquesa text-noite' : 'text-areia/85 ring-1 ring-borda-noite hover:bg-linho/10 hover:text-linho'}`}
          >
            {s.nome}
          </button>
        ))}
      </div>

      <div id="painel-simulador" role="tabpanel" aria-labelledby={`aba-${segId}`} className="grid items-start gap-8 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <div className="relative">
          <div aria-hidden className="absolute inset-x-6 top-10 h-3/4 rounded-full bg-turquesa/25 blur-3xl" />
          <p className="relative mb-3 text-center font-mono text-[0.7rem] uppercase tracking-wider text-turquesa-claro/75">Demonstração, com respostas prontas</p>
          <div className="relative">
            <TelaWhatsApp negocio={seg.negocio} hora={historico.at(-1)?.hora ?? '10:30'} status={respondendo ? 'digitando…' : 'online'} rodape={rodape} alturaConversa="h-[22rem]" rotulo={`Simulador de conversa com a Romana, ${seg.negocio}`}>
              <div className="flex flex-col gap-1.5" aria-live="polite">
                <EtiquetaDia>Hoje</EtiquetaDia>
                <BalaoWhatsApp lado="entrada" hora="10:30" quem="Romana">
                  {`Oi! Sou a Romana, assistente virtual da ${seg.negocio.replace(' (exemplo)', '')}, e uso inteligência artificial. Como posso ajudar?`}
                </BalaoWhatsApp>
                <AnimatePresence initial={false}>
                  {historico.map(({ p, hora }, i) => {
                    const aindaDigitando = respondendo && i === historico.length - 1
                    return (
                      <motion.div key={`${p.id}-${i}`} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-1.5">
                        <BalaoWhatsApp lado="saida" hora={hora} quem="Cliente">{p.pergunta}</BalaoWhatsApp>
                        {aindaDigitando ? <Digitando /> : (
                          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-1.5">
                            <BalaoWhatsApp lado="entrada" hora={hora} quem="Romana">{p.resposta}</BalaoWhatsApp>
                            {p.passaParaPessoa && <span className="self-center rounded-md bg-[#FFF3C4] px-2.5 py-1 text-[0.72rem] font-semibold text-[#6B5200]">Conversa passada para uma pessoa da equipe</span>}
                          </motion.div>
                        )}
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              </div>
            </TelaWhatsApp>
          </div>
        </div>

        <div className="vidro overflow-hidden rounded-2xl">
          <div className="flex items-center gap-2 border-b border-turquesa/15 px-4 py-2.5">
            <span aria-hidden className="flex gap-1.5"><span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" /></span>
            <p className="ml-2 font-mono text-[0.72rem] text-turquesa-claro/80">nos bastidores · WhatsApp + n8n + IA</p>
          </div>
          <div className="px-5 py-5">
            <p className="mb-4 text-legenda text-areia/75">O que o fluxo faria de verdade nessa conversa.</p>
            {ultima && !respondendo ? (
              <ol className="space-y-3">
                {ultima.bastidores.map((b, i) => (
                  <motion.li key={`${ultima.id}-${b.texto}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.25 }} className="flex items-start gap-3">
                    <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full ${b.tipo === 'pessoa' || b.tipo === 'pausa' || b.tipo === 'consentimento' ? 'bg-terracota text-grafite' : 'bg-turquesa text-noite'}`}>{icones[b.tipo]}</span>
                    <span className="text-legenda text-areia/90">{b.texto}</span>
                  </motion.li>
                ))}
              </ol>
            ) : (
              <p className="rounded-lg border border-dashed border-turquesa/25 p-4 font-mono text-[0.8rem] text-areia/60">{respondendo ? 'processando a mensagem…' : 'os passos aparecem aqui quando você tocar numa pergunta'}<span className="animate-pulse">_</span></p>
            )}
          </div>
        </div>
      </div>
    </Secao>
  )
}
