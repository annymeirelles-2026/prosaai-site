import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from './App'

// Renderiza a página inteira fora do navegador: pega erros de montagem e confere textos obrigatórios.
describe('página completa', () => {
  const html = renderToString(<App />)

  it('renderiza todas as seções', () => {
    for (const id of ['inicio', 'dor', 'relatorio', 'painel', 'simulador', 'financas', 'pacote', 'como-funciona', 'seguranca', 'conversar']) {
      expect(html).toContain(`id="${id}"`)
    }
  })
  it('marca a conversa e o simulador como demonstração', () => {
    expect(html).toContain('Demonstração')
    expect(html).toContain('nenhuma inteligência artificial é chamada nesta página')
  })
  it('marca o relatório como exemplo e cita a lei e o salário mínimo com fonte', () => {
    expect(html).toContain('Exemplo com números inventados')
    expect(html).toContain('Emenda Constitucional 141')
    expect(html).toContain('R$ 1.621')
    expect(html).toContain('d12797.htm')
  })
  it('diz o que a Romana nunca pede e que mensagens depois do atendimento dependem de autorização', () => {
    expect(html).toContain('A Romana nunca pede')
    expect(html).toContain('só com autorização')
  })
  it('diz que os números são estimativa', () => {
    expect(html).toContain('Não é promessa de resultado')
  })
  it('sem número de WhatsApp, os botões levam ao e-mail da marca e as redes aparecem', () => {
    expect(html).not.toContain('wa.me/')
    expect(html).toContain('mailto:prosa.ai26@gmail.com')
    expect(html).toContain('https://www.instagram.com/prosa_ai/')
    expect(html).toContain('https://www.youtube.com/@prosaaibr')
  })
  it('não traz nome pessoal nem rastreadores', () => {
    expect(html).not.toMatch(/Anny|Meireles|Meirelles/i)
    expect(html).not.toMatch(/googletagmanager|google-analytics|facebook\.net|hotjar/i)
  })
})
