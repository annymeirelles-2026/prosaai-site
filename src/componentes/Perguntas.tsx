import { ChevronDown } from 'lucide-react'
import { perguntasFrequentes } from '../dados/perguntas'
import { AVISO_LISTA, BotaoContato } from './comum/BotaoContato'
import { Secao } from './comum/Secao'

export function Perguntas() {
  return (
    <Secao id="perguntas" fundo="areia" titulo="Perguntas frequentes." texto={<p>Não achou a sua? Escreva: a resposta vem de uma pessoa.</p>}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <ul className="divide-y divide-borda border-y border-borda">
          {perguntasFrequentes.map((p) => (
            <li key={p.pergunta}>
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-destaque font-semibold text-petroleo-escuro [&::-webkit-details-marker]:hidden">
                  {p.pergunta}
                  <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="max-w-[65ch] pb-5 text-grafite-suave">{p.resposta}</p>
              </details>
            </li>
          ))}
        </ul>
        <div className="self-start rounded-cartao border border-borda bg-white p-6">
          <p className="font-semibold text-petroleo-escuro">Prefere perguntar direto?</p>
          <p className="mt-2 text-grafite-suave">A mensagem já vai pronta. Você só envia se quiser.</p>
          <p className="mt-3 text-legenda text-grafite-suave">{AVISO_LISTA}</p>
          <BotaoContato origem="perguntas" className="mt-5 w-full" />
        </div>
      </div>
    </Secao>
  )
}
