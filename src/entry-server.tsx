/**
 * Entrada usada só na hora do build: monta a página em HTML (pré-renderização), para o texto
 * aparecer antes do JavaScript carregar e para o Google ler tudo de primeira.
 */
import { renderToString } from 'react-dom/server'
import App from './App'
import { config } from './config'
import { perguntasFrequentes } from './dados/perguntas'

export function render(): string {
  return renderToString(<App />)
}

/** Dados estruturados (schema.org). Sem endereço e sem CNPJ, de propósito. */
export function dadosEstruturados(): object[] {
  const redes = [config.redes.youtube, config.redes.instagram].filter((r) => r.startsWith('https://'))
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Prosa Aí',
      url: config.site,
      description: 'Agentes de inteligência artificial no WhatsApp para pequenos negócios da Região dos Lagos (pousadas, salões e clínicas), com relatório mensal e treinamento de atendimento.',
      areaServed: ['Cabo Frio', 'Arraial do Cabo', 'Armação dos Búzios', 'São Pedro da Aldeia', 'Araruama', 'Iguaba Grande'].map((name) => ({ '@type': 'City', name })),
      knowsLanguage: 'pt-BR',
      ...(config.email ? { email: config.email } : {}),
      ...(redes.length ? { sameAs: redes } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: perguntasFrequentes.map((p) => ({
        '@type': 'Question',
        name: p.pergunta,
        acceptedAnswer: { '@type': 'Answer', text: p.resposta },
      })),
    },
  ]
}
