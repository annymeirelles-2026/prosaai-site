import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from './App'

// Renderiza a página inteira fora do navegador: pega erros de montagem e confere textos obrigatórios.
describe('página completa', () => {
  const html = renderToString(<App />)

  it('renderiza todas as seções', () => {
    for (const id of ['inicio', 'video', 'seu-agente', 'simulador', 'relatorio', 'painel', 'canais-oficiais', 'seguranca', 'perguntas', 'conversar']) {
      expect(html).toContain(`id="${id}"`)
    }
  })
  it('tem um único título principal (h1)', () => {
    expect(html.match(/<h1[ >]/g)?.length).toBe(1)
  })
  it('marca a conversa e o simulador como demonstração', () => {
    expect(html).toContain('Demonstração')
    expect(html).toContain('nenhuma inteligência artificial é chamada nesta página')
  })
  it('marca o relatório como exemplo e cita o salário mínimo com fonte oficial', () => {
    expect(html).toContain('Exemplo com números inventados')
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
  it('os botões abrem o WhatsApp da Romana, sem marcação de origem, e as redes aparecem', () => {
    expect(html).toContain('wa.me/5522999739934')
    expect(html).toContain('mailto:prosa.ai26@gmail.com')
    expect(html).not.toContain(encodeURIComponent('(site ·'))
    expect(html).toContain('https://www.instagram.com/prosa_ai/')
    expect(html).toContain('https://www.youtube.com/@prosaaibr')
  })
  it('não mostra botão de vídeo desativado e o vídeo avisa da voz de IA', () => {
    expect(html).not.toContain('Vídeo em produção')
    expect(html).toContain('voz criada com inteligência artificial')
  })
  it('mostra o número oficial e os canais oficiais', () => {
    expect(html).toContain('(22) 99973-9934')
    expect(html).toContain('Como saber que é a Prosa Aí de verdade')
    expect(html).toContain('Cabo Frio')
  })
  it('convida para conversar com a Romana e explica para que serve o contato', () => {
    expect(html).toContain('Converse com a Romana')
    expect(html).toContain('servem só para')
    expect(html).not.toMatch(/piloto/i)
    expect(html).toContain('/privacidade/')
  })
  it('perguntas frequentes pedidas estão na página', () => {
    for (const p of ['Mantenho o meu número de WhatsApp?', 'API oficial?', 'Quanto tempo leva a implantação?', 'Tem fidelidade?', 'falar com uma pessoa?', 'Como eu começo?', 'Quanto custa?']) expect(html).toContain(p)
  })
  it('o podcast fica só no rodapé e nada do Spotify carrega antes do toque', () => {
    expect(html).not.toContain('open.spotify.com/embed')
    expect(html).toContain('open.spotify.com/episode/1LZ6NaE899uVhQbyCDRC99')
  })
  it('a página principal não leva às planilhas nem às ferramentas financeiras', () => {
    expect(html).not.toMatch(/planilha|\/ferramentas\//i)
    expect(html).not.toContain('em até 1 minuto')
  })
  it('não publica preço, prazo nem condição de fidelidade', () => {
    expect(html).toContain('A Romana te passa os valores na conversa')
    expect(html).not.toMatch(/R\$\s?1\.500|R\$\s?450/)
    expect(html).not.toMatch(/\d+\s*(dias|semanas) (para|de) implanta/i)
    expect(html).not.toMatch(/sem fidelidade|multa/i)
  })
  it('a mensagem pronta é para a Romana', () => {
    expect(html).toContain(encodeURIComponent('Oi, Romana! Vim pelo site da Prosa Aí'))
  })
  it('não traz nome pessoal nem rastreadores', () => {
    expect(html).not.toMatch(/Anny|Meireles|Meirelles/i)
    expect(html).not.toMatch(/googletagmanager|google-analytics|facebook\.net|hotjar/i)
  })
})
