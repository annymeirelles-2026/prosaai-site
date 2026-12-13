import { motion } from 'framer-motion'
import { Calculator } from 'lucide-react'
import { BotaoLink } from '../comum/Botao'
import { DemoRamos } from './DemoRamos'
import { VideoLeve } from './VideoLeve'

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="escuro relative overflow-hidden bg-noite pb-20 pt-28 text-linho md:pb-28 md:pt-36">
      {/* Linhas de onda ao fundo, como o mar e a voz da logo */}
      <svg aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-72 w-[70rem] opacity-[0.12]" viewBox="0 0 1000 200" fill="none" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M0 ${90 + i * 18} C 160 ${40 + i * 18}, 320 ${150 + i * 18}, 500 ${90 + i * 18} S 840 ${40 + i * 18}, 1000 ${90 + i * 18}`} stroke="#C87D55" strokeWidth="2" />
        ))}
      </svg>
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} className="lg:pt-10">
          <h1 id="inicio-titulo" className="text-titulo-1 font-extrabold">Você fecha às 18h. O seu WhatsApp continua atendendo.</h1>
          <p className="mt-7 max-w-[52ch] text-destaque leading-relaxed text-areia/85">
            A Prosa Aí coloca no WhatsApp do seu negócio uma atendente com inteligência artificial. Ela responde preço, marca horário, confirma reserva e chama você quando o assunto pede uma pessoa. Para pousadas, salões, clínicas e o comércio da Região dos Lagos.
          </p>
          <div className="mt-9 flex flex-wrap gap-x-3 gap-y-3">
            <BotaoLink href="#painel" icone={<Calculator aria-hidden className="size-5" />}>Calcular quanto você perde</BotaoLink>
            <VideoLeve />
          </div>
          <p className="mt-8 max-w-[48ch] text-sm text-areia/65">Ela avisa logo na primeira mensagem que é uma inteligência artificial, não pede senha nem cartão e passa para você tudo que for pagamento, saúde ou reclamação.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}>
          <DemoRamos />
        </motion.div>
      </div>
    </section>
  )
}
