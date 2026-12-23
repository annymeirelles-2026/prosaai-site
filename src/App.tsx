import { MotionConfig } from 'framer-motion'
import { MapaArquitetura } from './componentes/arquitetura/MapaArquitetura'
import { ChamadaFinal } from './componentes/ChamadaFinal'
import { BotaoFlutuante } from './componentes/comum/BotaoFlutuante'
import { Cabecalho } from './componentes/comum/Cabecalho'
import { Rodape } from './componentes/comum/Rodape'
import { Dor } from './componentes/Dor'
import { Hero } from './componentes/hero/Hero'
import { Pacote } from './componentes/Pacote'
import { PainelRetorno } from './componentes/painel/PainelRetorno'
import { Perguntas } from './componentes/Perguntas'
import { Podcast } from './componentes/Podcast'
import { RelatorioMes } from './componentes/RelatorioMes'
import { Seguranca } from './componentes/Seguranca'
import { SimuladorRomana } from './componentes/simulador/SimuladorRomana'
import { ProvedorDiagnostico } from './contexto/Diagnostico'

// Ordem da versão azul (dez/2026): conversa em WhatsApp no topo, depois o problema, o seu agente de IA, o simulador e os números.
// As ferramentas financeiras saíram da página principal e ficam em /ferramentas/.
export default function App() {
  return (
    // reducedMotion="user": quem pede menos movimento no sistema vê a página sem animações
    <MotionConfig reducedMotion="user">
      <ProvedorDiagnostico>
        <Cabecalho />
        <main id="conteudo">
          <Hero />
          <Dor />
          <Pacote />
          <SimuladorRomana />
          <RelatorioMes />
          <PainelRetorno />
          <MapaArquitetura />
          <Seguranca />
          <Podcast />
          <Perguntas />
          <ChamadaFinal />
        </main>
        <Rodape />
        <BotaoFlutuante />
      </ProvedorDiagnostico>
    </MotionConfig>
  )
}
