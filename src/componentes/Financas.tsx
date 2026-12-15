import { AlertTriangle, Download } from 'lucide-react'
import { useId, useState } from 'react'
import { caixaDoMes, precoDaHora, precoDoServico } from '../lib/financas'
import { porcento, reais, reaisCentavos } from '../lib/formatar'
import { Secao } from './comum/Secao'

function Campo({ rotulo, valor, aoMudar, sufixo, passo = 1, max }: { rotulo: string; valor: number; aoMudar: (v: number) => void; sufixo?: string; passo?: number; max?: number }) {
  const id = useId()
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_8.5rem] items-center gap-3">
      <label htmlFor={id} className="text-grafite">{rotulo}</label>
      <div className="flex items-center gap-1.5">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          max={max}
          step={passo}
          value={Number.isFinite(valor) ? valor : ''}
          onChange={(e) => aoMudar(e.target.value === '' ? NaN : Math.max(0, Number(e.target.value)))}
          className="min-h-11 w-full rounded-peca border-2 border-cinza-linha bg-white px-3 text-right transition-colors hover:border-petroleo focus:border-petroleo"
        />
        {sufixo && <span className="w-6 text-sm text-grafite-suave">{sufixo}</span>}
      </div>
    </div>
  )
}

const n = (v: number) => (Number.isFinite(v) ? v : 0)

function PrecoDoServico() {
  const [fixos, setFixos] = useState(1200)
  const [retirada, setRetirada] = useState(3000)
  const [horas, setHoras] = useState(120)
  const [taxas, setTaxas] = useState(10)
  const [margem, setMargem] = useState(15)
  const [horasServico, setHorasServico] = useState(1)
  const [material, setMaterial] = useState(20)
  const r = precoDaHora({ custosFixos: n(fixos), retiradaDesejada: n(retirada), horasVendaveis: n(horas), taxasPct: n(taxas) / 100, margemPct: n(margem) / 100 })

  return (
    <div className="rounded-cartao bg-linho p-6 sm:p-8">
      <h3 className="text-titulo-3 font-bold text-petroleo-escuro">Preço do serviço</h3>
      <p className="mt-2 text-grafite-suave">Quanto a sua hora precisa valer para pagar as contas e sobrar para você.</p>
      <div className="mt-6 space-y-3">
        <Campo rotulo="Custos fixos do mês (aluguel, internet, contador)" valor={fixos} aoMudar={setFixos} sufixo="R$" passo={50} />
        <Campo rotulo="Quanto você quer tirar por mês" valor={retirada} aoMudar={setRetirada} sufixo="R$" passo={100} />
        <Campo rotulo="Horas por mês atendendo cliente" valor={horas} aoMudar={setHoras} sufixo="h" />
        <Campo rotulo="Impostos e taxas da maquininha" valor={taxas} aoMudar={setTaxas} sufixo="%" max={99} />
        <Campo rotulo="Margem para imprevistos" valor={margem} aoMudar={setMargem} sufixo="%" max={99} />
      </div>
      <div className="mt-6 border-t border-borda pt-5" aria-live="polite">
        {r.valido ? (
          <>
            <p className="text-sm text-grafite-suave">Preço mínimo da sua hora</p>
            <p className="text-[2.4rem] font-extrabold leading-tight text-petroleo-escuro">{reaisCentavos(r.precoMinimoHora)}</p>
            <div className="mt-4 space-y-3">
              <Campo rotulo="Horas de um serviço" valor={horasServico} aoMudar={setHorasServico} sufixo="h" passo={0.5} />
              <Campo rotulo="Material gasto nele" valor={material} aoMudar={setMaterial} sufixo="R$" passo={5} />
            </div>
            <p className="mt-4 text-grafite">Cobre pelo menos <strong className="text-petroleo-escuro">{reaisCentavos(precoDoServico(n(horasServico), r.precoMinimoHora, n(material)))}</strong> por esse serviço.</p>
          </>
        ) : (
          <p className="flex gap-2 text-terracota-texto"><AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0" />Coloque mais de zero horas e deixe impostos mais margem abaixo de 100% para calcular.</p>
        )}
      </div>
    </div>
  )
}

function CaixaDoMes() {
  const [entradas, setEntradas] = useState(8000)
  const [gastos, setGastos] = useState(3000)
  const [pessoais, setPessoais] = useState(1200)
  const r = caixaDoMes({ entradas: n(entradas), gastosNegocio: n(gastos), gastosPessoais: n(pessoais) })
  const total = Math.max(1, n(entradas))
  const larg = (v: number) => `${Math.max(0, Math.min(100, (v / total) * 100))}%`

  return (
    <div className="rounded-cartao bg-linho p-6 sm:p-8">
      <h3 className="text-titulo-3 font-bold text-petroleo-escuro">Caixa do mês</h3>
      <p className="mt-2 text-grafite-suave">Separa o dinheiro do negócio do dinheiro de casa e mostra o lucro de verdade.</p>
      <div className="mt-6 space-y-3">
        <Campo rotulo="Entrou de clientes" valor={entradas} aoMudar={setEntradas} sufixo="R$" passo={100} />
        <Campo rotulo="Gastos do negócio" valor={gastos} aoMudar={setGastos} sufixo="R$" passo={100} />
        <Campo rotulo="Contas pessoais pagas com dinheiro do negócio" valor={pessoais} aoMudar={setPessoais} sufixo="R$" passo={50} />
      </div>
      <div className="mt-6 border-t border-borda pt-5" aria-live="polite">
        <div className="flex h-4 overflow-hidden rounded-full bg-areia" role="img" aria-label={`De ${reais(n(entradas))} que entraram: ${reais(n(gastos))} de gastos do negócio, ${reais(n(pessoais))} de contas pessoais e ${reais(Math.max(0, r.sobra))} de sobra.`}>
          <div className="bg-grafite-suave" style={{ width: larg(n(gastos)) }} />
          <div className="bg-terracota" style={{ width: larg(n(pessoais)) }} />
          <div className="bg-petroleo" style={{ width: larg(Math.max(0, r.sobra)) }} />
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-grafite-suave">
          <li><span className="mr-1.5 inline-block size-2.5 rounded-sm bg-grafite-suave" />Gastos do negócio</li>
          <li><span className="mr-1.5 inline-block size-2.5 rounded-sm bg-terracota" />Contas pessoais</li>
          <li><span className="mr-1.5 inline-block size-2.5 rounded-sm bg-petroleo" />Sobra</li>
        </ul>
        <dl className="mt-5 grid grid-cols-2 gap-4">
          <div><dt className="text-sm text-grafite-suave">Lucro real do negócio</dt><dd className="text-[1.9rem] font-extrabold text-petroleo-escuro">{reais(r.lucroReal)}</dd><dd className="text-sm text-grafite-suave">{porcento(r.margem)} do que entrou</dd></div>
          <div><dt className="text-sm text-grafite-suave">Sobra depois das contas pessoais</dt><dd className={`text-[1.9rem] font-extrabold ${r.sobra < 0 ? 'text-terracota-texto' : 'text-petroleo-escuro'}`}>{reais(r.sobra)}</dd></div>
        </dl>
        {r.alertaMistura && <p className="mt-4 flex gap-2 text-sm text-terracota-texto"><AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" />{reais(n(pessoais))} de contas pessoais saíram do caixa do negócio. Separar as duas contas ajuda a saber quanto o negócio dá de verdade.</p>}
      </div>
    </div>
  )
}

const planilhas = [
  { arquivo: 'caixa-do-autonomo.xlsx', nome: 'Caixa do autônomo', faz: 'entradas e saídas, fluxo de 90 dias e reserva' },
  { arquivo: 'preco-do-servico.xlsx', nome: 'Preço do serviço', faz: 'preço da hora e orçamento com material' },
  { arquivo: 'clientes-do-autonomo.xlsx', nome: 'Clientes do autônomo', faz: 'etapas, conversas e quem está sem contato' },
]

export function Financas() {
  return (
    <Secao
      id="financas"
      fundo="areia"
      chamada={{ pergunta: 'Quer as ferramentas junto com o atendimento?', origem: 'financas' }}
      titulo="O financeiro vem junto: preço certo e caixa separado."
      texto={<p>De nada adianta atender mais se o preço não paga as contas. Junto do atendimento, você recebe ferramentas simples para cobrar o valor certo e ver quanto o negócio dá de verdade. Experimente aqui com os seus números: nada sai do seu navegador.</p>}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <PrecoDoServico />
        <CaixaDoMes />
      </div>
      <div className="mt-10">
        <p className="font-semibold text-grafite">Planilhas completas para Excel ou Google Planilhas, com um negócio de exemplo preenchido</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {planilhas.map((p) => (
            <li key={p.arquivo}>
              <a href={`./planilhas/${p.arquivo}`} download className="group flex min-h-16 items-start gap-3 rounded-peca border border-borda bg-linho px-4 py-3 transition-colors hover:border-petroleo">
                <Download aria-hidden className="mt-1 size-5 shrink-0 text-petroleo" />
                <span><span className="block font-semibold text-petroleo-escuro group-hover:underline">{p.nome}</span><span className="block text-sm text-grafite-suave">{p.faz}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-grafite-suave">Material educativo, com dados de exemplo. Confira impostos e obrigações do seu caso com um contador.</p>
      </div>
    </Secao>
  )
}
