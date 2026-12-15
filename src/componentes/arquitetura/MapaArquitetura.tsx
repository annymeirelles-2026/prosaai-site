import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, BrainCircuit, Database, MessageCircle, UserRound, Workflow } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Secao } from '../comum/Secao'

interface Etapa { id: string; nome: string; papel: string; icone: ReactNode; oQueFaz: string; cuidado: string }

const etapas: Etapa[] = [
  { id: 'whatsapp', nome: 'WhatsApp', papel: 'onde o cliente já está', icone: <MessageCircle aria-hidden />, oQueFaz: 'O cliente escreve no número do seu negócio, como sempre fez. Ninguém precisa baixar aplicativo nem criar conta.', cuidado: 'Na primeira mensagem, a Romana avisa que é inteligência artificial.' },
  { id: 'n8n', nome: 'n8n', papel: 'o organizador', icone: <Workflow aria-hidden />, oQueFaz: 'Recebe cada mensagem e decide o caminho: responder, olhar a agenda, guardar o contato ou chamar uma pessoa. É uma ferramenta de automação de código aberto, instalada em servidor próprio.', cuidado: 'Senhas e chaves ficam num cofre de credenciais, nunca escritas no fluxo.' },
  { id: 'ia', nome: 'Inteligência artificial', papel: 'quem escreve a resposta', icone: <BrainCircuit aria-hidden />, oQueFaz: 'Lê a pergunta e escreve a resposta usando só o que o seu negócio informou: serviços, preços, horários e regras.', cuidado: 'O que não está na base vai para uma pessoa, em vez de a IA inventar.' },
  { id: 'banco', nome: 'Banco de dados', papel: 'a memória', icone: <Database aria-hidden />, oQueFaz: 'Guarda o histórico de cada conversa (PostgreSQL), para a Romana lembrar o que já foi dito e para montar o seu relatório.', cuidado: 'Acesso restrito, no servidor do projeto.' },
  { id: 'pessoa', nome: 'Você e sua equipe', papel: 'quem decide', icone: <UserRound aria-hidden />, oQueFaz: 'Recebem no celular as conversas que precisam de gente, com um resumo do que o cliente quer.', cuidado: 'O cliente sempre consegue chegar a uma pessoa.' },
]

export function MapaArquitetura() {
  const [ativa, setAtiva] = useState(etapas[0])
  return (
    <Secao id="como-funciona" fundo="areia" titulo="Como funciona por dentro." chamada={{ pergunta: 'Quer ver como ficaria no seu negócio?', origem: 'como-funciona' }} texto={<p>Cinco peças conversando, e a última é sempre uma pessoa. Toque em cada uma.</p>}>
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {etapas.map((et, i) => (
          <li key={et.id} className="contents">
            <button
              type="button"
              aria-pressed={ativa.id === et.id}
              onClick={() => setAtiva(et)}
              className={`flex min-h-20 flex-1 items-center gap-3 rounded-peca border-2 p-4 text-left transition-colors duration-150 md:flex-col md:text-center ${ativa.id === et.id ? 'border-petroleo bg-petroleo text-linho' : 'border-borda bg-linho text-grafite hover:border-petroleo'}`}
            >
              <span className={`grid size-11 shrink-0 place-items-center rounded-full ${ativa.id === et.id ? 'bg-terracota text-grafite' : 'bg-petroleo-claro text-petroleo'}`}>{et.icone}</span>
              <span>
                <span className="block font-semibold">{et.nome}</span>
                <span className={`block text-sm ${ativa.id === et.id ? 'text-linho/80' : 'text-grafite-suave'}`}>{et.papel}</span>
              </span>
            </button>
            {i < etapas.length - 1 && (
              <span aria-hidden className="flex justify-center text-terracota-texto">
                <ArrowDown className="size-5 md:hidden" />
                <ArrowRight className="hidden size-5 md:block" />
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-6 min-h-[8rem] rounded-cartao bg-linho p-6" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={ativa.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="grid gap-4 md:grid-cols-[2fr_1fr]">
            <div>
              <p className="text-titulo-3 font-bold text-petroleo-escuro">{ativa.nome}</p>
              <p className="mt-2 text-grafite-suave">{ativa.oQueFaz}</p>
            </div>
            <p className="self-start border-l-4 border-terracota pl-4 text-grafite"><span className="mb-1 block text-sm font-semibold text-terracota-texto">Cuidado que vem junto</span>{ativa.cuidado}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Secao>
  )
}
