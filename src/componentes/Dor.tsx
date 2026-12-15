import { ArrowRight, Scale } from 'lucide-react'
import { Secao } from './comum/Secao'

const repeticoes = [
  { hoje: 'Responder preço e datas livres, a mesma pergunta várias vezes por dia', depois: 'Responde na hora, com a sua tabela' },
  { hoje: 'Ver a mensagem das 23h só de manhã, quando o cliente já fechou com outro', depois: 'Atende de madrugada, no feriado e na sua folga' },
  { hoje: 'Confirmar horário e lembrar o cliente na véspera', depois: 'Manda o lembrete e registra a resposta' },
  { hoje: 'Remarcar quando alguém desiste', depois: 'Oferece novos horários e libera o antigo' },
  { hoje: 'Perguntar como foi o atendimento e pedir avaliação', depois: 'Pergunta depois do serviço, só para quem aceitou' },
  { hoje: 'Lembrar quem pediu o quê', depois: 'Guarda o histórico de cada conversa' },
]

export function Dor() {
  return (
    <Secao
      id="dor"
      titulo="Você é a recepção, o caixa e o atendimento ao mesmo tempo."
      chamada={{ pergunta: 'Quer tirar o repetitivo das suas costas?', origem: 'dor' }}
      texto={<p>Quem toca um pequeno negócio responde o WhatsApp entre um cliente e outro, à noite e no domingo. Contratar alguém só para isso pesa no caixa. A Prosa Aí assume o que se repete e devolve para você o que precisa de você.</p>}
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div>
          <div className="mb-3 hidden grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,0.85fr)] gap-4 text-sm font-semibold text-grafite-suave sm:grid">
            <span>O que você repete hoje</span><span /><span>Com a Prosa Aí</span>
          </div>
          <ul className="divide-y divide-borda border-y border-borda">
            {repeticoes.map((r) => (
              <li key={r.hoje} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,0.85fr)] sm:items-center sm:gap-4">
                <span className="text-grafite">{r.hoje}</span>
                <ArrowRight aria-hidden className="hidden size-5 text-terracota sm:block" />
                <span className="font-semibold text-petroleo">{r.depois}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside aria-labelledby="lei-titulo" className="self-start rounded-cartao bg-petroleo p-7 text-linho">
          <Scale aria-hidden className="mb-4 size-7 text-terracota" />
          <h3 id="lei-titulo" className="text-titulo-3 font-bold">A Emenda 141 acaba com a escala 6x1</h3>
          <p className="mt-3 text-areia/90">
            A partir de 16 de dezembro de 2026, quem tem carteira assinada passa a ter 2 folgas por semana, com jornada máxima de 42 horas semanais, sem redução de salário. Em dezembro de 2027, o limite cai para 40 horas.
          </p>
          <p className="mt-3 text-areia/90">
            Na prática, as folgas de quem cuida da recepção precisam de cobertura. Um salário mínimo em 2026 é de R$ 1.621 por mês, antes de encargos e benefícios.
          </p>
          <p className="mt-5 text-sm text-areia/70">
            Fontes: <a className="underline underline-offset-2 hover:text-linho" href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm" target="_blank" rel="noopener noreferrer">Emenda Constitucional 141, de 16/10/2026</a> e <a className="underline underline-offset-2 hover:text-linho" href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12797.htm" target="_blank" rel="noopener noreferrer">Decreto 12.797/2025</a>.
          </p>
        </aside>
      </div>
    </Secao>
  )
}
