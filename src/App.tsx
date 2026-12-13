import { MotionConfig } from 'framer-motion'
import { MapaArquitetura } from './componentes/arquitetura/MapaArquitetura'
import { ChamadaFinal } from './componentes/ChamadaFinal'
import { BotaoFlutuante } from './componentes/comum/BotaoFlutuante'
import { Cabecalho } from './componentes/comum/Cabecalho'
import { Rodape } from './componentes/comum/Rodape'
import { Dor } from './componentes/Dor'
import { Financas } from './componentes/Financas'
import { Hero } from './componentes/hero/Hero'
import { Pacote } from './componentes/Pacote'
import { PainelRetorno } from './componentes/painel/PainelRetorno'
import { RelatorioMes } from './componentes/RelatorioMes'
import { Seguranca } from './componentes/Seguranca'
import { SimuladorRomana } from './componentes/simulador/SimuladorRomana'
import { ProvedorDiagnostico } from './contexto/Diagnostico'

export default function App() {
  return (
    // reducedMotion="user": quem pede menos movimento no sistema vê a página sem animações
    <MotionConfig reducedMotion="user">
      <ProvedorDiagnostico>
        <Cabecalho />
        <main id="conteudo">
          <Hero />
          <Dor />
          <RelatorioMes />
          <PainelRetorno />
          <SimuladorRomana />
          <Financas />
          <Pacote />
          <MapaArquitetura />
          <Seguranca />
          <ChamadaFinal />
        </main>
        <Rodape />
        <BotaoFlutuante />
      </ProvedorDiagnostico>
    </MotionConfig>
  )
}
