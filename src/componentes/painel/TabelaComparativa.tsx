import type { Resultado } from '../../lib/calculos'
import { decimal, numero, porcento, reais, tempo } from '../../lib/formatar'

interface Props { r: Resultado; tempoManual: number; tempoAgente: number }

export function TabelaComparativa({ r, tempoManual, tempoAgente }: Props) {
  const linhas: [string, string, string][] = [
    ['Tempo de resposta', tempo(tempoManual), tempo(tempoAgente)],
    ['Disponibilidade', 'No horário da equipe', '24 horas, todos os dias'],
    ['Contatos que desistem pela demora', `${numero(r.manual.contatosPerdidos)} (${porcento(r.manual.perda)})`, `${numero(r.agente.contatosPerdidos)} (${porcento(r.agente.perda)})`],
    ['Vendas fechadas', decimal(r.manual.vendas), decimal(r.agente.vendas)],
    ['Receita das conversas', reais(r.manual.receita), reais(r.agente.receita)],
    ['Horas da equipe no atendimento', `${numero(r.manual.horasEquipe)} h`, `${numero(r.agente.horasEquipe)} h`],
    ['Custo do atendimento', reais(r.manual.custoTotal), reais(r.agente.custoTotal)],
    ['Resultado (receita − custo)', reais(r.manual.resultado), reais(r.agente.resultado)],
  ]
  return (
    <div className="overflow-x-auto rounded-cartao border border-borda bg-white shadow-[0_1px_2px_rgb(30_36_43/0.06)]">
      <table className="w-full min-w-[34rem] text-left">
        <caption className="px-5 pt-5 text-left">
          <span className="block text-titulo-3 font-semibold text-petroleo-escuro">Comparativo por mês</span>
          <span className="block text-legenda text-grafite-suave">A taxa de fechamento é a mesma nos dois cenários; muda quantas conversas chegam a ser respondidas.</span>
        </caption>
        <thead>
          <tr className="border-b-2 border-borda text-legenda text-grafite-suave">
            <th scope="col" className="px-5 py-3 font-semibold">Item</th>
            <th scope="col" className="px-5 py-3 font-semibold">Manual</th>
            <th scope="col" className="px-5 py-3 font-semibold text-petroleo">Com agente</th>
          </tr>
        </thead>
        <tbody>
          {linhas.map(([item, m, a], i) => (
            <tr key={item} className={`border-b border-borda/70 last:border-0 ${i === linhas.length - 1 ? 'font-semibold' : ''}`}>
              <th scope="row" className="px-5 py-3 font-normal text-grafite">{item}</th>
              <td className="px-5 py-3 text-grafite-suave">{m}</td>
              <td className="px-5 py-3 text-petroleo-escuro">{a}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
