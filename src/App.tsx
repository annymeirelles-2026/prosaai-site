import { MotionConfig } from 'framer-motion'
import { ChamadaFinal } from './componentes/ChamadaFinal'
import { BotaoFlutuante } from './componentes/comum/BotaoFlutuante'
import { Cabecalho } from './componentes/comum/Cabecalho'
import { Rodape } from './componentes/comum/Rodape'
import { Hero } from './componentes/hero/Hero'
import { Pacote } from './componentes/Pacote'
import { PainelRetorno } from './componentes/painel/PainelRetorno'
import { Perguntas } from './componentes/Perguntas'
import { RelatorioMes } from './componentes/RelatorioMes'
import { Seguranca } from './componentes/Seguranca'
import { SimuladorRomana } from './componentes/simulador/SimuladorRomana'
import { ProvedorDiagnostico } from './contexto/Diagnostico'

// Ordem enxuta (26/12/2026): o que importa na frente.
// 1. Romana atendendo  2. O que você recebe e como entra no ar  3. Simulador  4. Relatório do mês
// 5. Quanto você perde  6. Segurança  7. Perguntas  8. Chamada final.
// Saíram do site: ferramentas financeiras e planilhas (endereços antigos levam à página principal),
// quadro da escala 6x1, "como funciona por dentro" (n8n) e a seção do podcast (o podcast segue no rodapé).
export default function App() {
  return (
    // reducedMotion="user": quem pede menos movimento no sistema vê a página sem animações
    <MotionConfig reducedMotion="user">
      <ProvedorDiagnostico>
        <Cabecalho />
        <main id="conteudo">
          <Hero />
          <Pacote />
          <SimuladorRomana />
          <RelatorioMes />
          <PainelRetorno />
          <Seguranca />
          <Perguntas />
          <ChamadaFinal />
        </main>
        <Rodape />
        <BotaoFlutuante />
      </ProvedorDiagnostico>
    </MotionConfig>
  )
}
