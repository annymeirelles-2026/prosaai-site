import { config } from '../config'
import { useDiagnostico } from '../contexto/Diagnostico'
import { AVISO_LISTA, BotaoContato } from './comum/BotaoContato'

export function ChamadaFinal() {
  const { usado } = useDiagnostico()
  return (
    <section id="conversar" aria-labelledby="conversar-titulo" className="escuro bg-petroleo py-20 text-linho md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end">
        <div>
          <h2 id="conversar-titulo" className="text-titulo-2 font-bold">Tudo que você repete, a Romana pode fazer.</h2>
          <p className="mt-5 max-w-[56ch] text-destaque text-areia/85">
            {config.pilotoFechado
              ? 'Estamos em piloto fechado, com poucos negócios da Região dos Lagos. Entre na lista de espera e avisamos quando abrir vaga. A conversa começa por entender como você atende hoje.'
              : 'A conversa começa por entender como você atende hoje: o que mais perguntam, o que só você pode responder e onde o tempo se perde.'}
            {usado && ' A mensagem já vai com os números que você simulou.'}
          </p>
          <p className="mt-4 max-w-[60ch] text-sm text-areia/70">{AVISO_LISTA} O botão só abre a mensagem pronta; quem decide enviar é você.</p>
        </div>
        <BotaoContato origem="final" className="w-full md:w-auto" />
      </div>
    </section>
  )
}
