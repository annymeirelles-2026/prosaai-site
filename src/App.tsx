import { MotionConfig } from 'framer-motion'
import { Onda } from './componentes/cabo-frio/CenaCaboFrio'
import { ChamadaFinal } from './componentes/ChamadaFinal'
import { BotaoFlutuante } from './componentes/comum/BotaoFlutuante'
import { Cabecalho } from './componentes/comum/Cabecalho'
import { Rodape } from './componentes/comum/Rodape'
import { Confianca } from './componentes/Confianca'
import { Hero } from './componentes/hero/Hero'
import { Pacote } from './componentes/Pacote'
import { PainelRetorno } from './componentes/painel/PainelRetorno'
import { Perguntas } from './componentes/Perguntas'
import { RelatorioMes } from './componentes/RelatorioMes'
import { Seguranca } from './componentes/Seguranca'
import { SimuladorRomana } from './componentes/simulador/SimuladorRomana'
import { VideoComoFunciona } from './componentes/VideoComoFunciona'
import { ProvedorDiagnostico } from './contexto/Diagnostico'

// Cores das seções, para as ondas entre uma e outra
const NOITE = '#041D33', LINHO = '#F6F9FC', AREIA = '#F3EEE4', MAR = '#0A5C8E'

// Versão Cabo Frio (26/12/2026): o topo é um fim de tarde na Praia do Forte, o mar "desce" pela página em ondas.
// 1. Romana atendendo  2. Vídeo  3. Seu agente de IA  4. Simulador  5. Relatório  6. Quanto você perde
// 7. Canais oficiais (sem golpe)  8. Segurança  9. Perguntas  10. Chamada final.
export default function App() {
  return (
    // reducedMotion="user": quem pede menos movimento no sistema vê a página sem animações
    <MotionConfig reducedMotion="user">
      <ProvedorDiagnostico>
        <Cabecalho />
        <main id="conteudo">
          <Hero />
          <VideoComoFunciona />
          <Onda de={NOITE} para={LINHO} />
          <Pacote />
          <Onda de={LINHO} para={NOITE} invertida />
          <SimuladorRomana />
          <RelatorioMes />
          <Onda de={NOITE} para={AREIA} />
          <PainelRetorno />
          <Onda de={AREIA} para={LINHO} invertida />
          <Confianca />
          <Seguranca />
          <Onda de={LINHO} para={AREIA} />
          <Perguntas />
          <Onda de={AREIA} para={MAR} invertida />
          <ChamadaFinal />
        </main>
        <Rodape />
        <BotaoFlutuante />
      </ProvedorDiagnostico>
    </MotionConfig>
  )
}
