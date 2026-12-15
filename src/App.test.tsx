import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from './App'

// Renderiza a página inteira fora do navegador: pega erros de montagem e confere textos obrigatórios.
describe('página completa', () => {
  const html = renderToString(<App />)

  it('renderiza todas as seções', () => {
    for (const id of ['inicio', 'dor', 'relatorio', 'painel', 'simulador', 'podcast', 'financas', 'pacote', 'como-funciona', 'seguranca', 'perguntas', 'conversar']) {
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
  it('marca o relatório como exemplo e cita a lei com fonte oficial e o salário mínimo', () => {
    expect(html).toContain('Exemplo com números inventados')
    expect(html).toContain('42 horas semanais, sem redução de salário')
    expect(html).toContain('emc141.htm')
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
  it('sem número de WhatsApp, os botões levam ao e-mail da marca, com a origem do clique, e as redes aparecem', () => {
    expect(html).not.toContain('wa.me/')
    expect(html).toContain('mailto:prosa.ai26@gmail.com')
    expect(html).toContain(encodeURIComponent('(site · topo)'))
    expect(html).toContain('https://www.instagram.com/prosa_ai/')
    expect(html).toContain('https://www.youtube.com/@prosaaibr')
  })
  it('não mostra botão de vídeo desativado', () => {
    expect(html).not.toContain('Vídeo em produção')
  })
  it('piloto fechado: convida para a lista de espera e explica para que serve o contato', () => {
    expect(html).toContain('Quero conversar sobre o piloto')
    expect(html).toContain('servem só para')
    expect(html).toContain('lista de espera')
  })
  it('perguntas frequentes pedidas estão na página', () => {
    for (const p of ['Mantenho o meu número de WhatsApp?', 'API oficial?', 'Quanto tempo leva a implantação?', 'Tem fidelidade?', 'falar com uma pessoa?', 'Como funciona o piloto fechado?']) expect(html).toContain(p)
  })
  it('podcast com aviso de vozes de IA; o tocador do Spotify só carrega depois do toque', () => {
    expect(html).toContain('Ouça a equipe')
    expect(html).toContain('geradas por inteligência artificial')
    expect(html).not.toContain('open.spotify.com/embed')
    expect(html).toContain('open.spotify.com/episode/1LZ6NaE899uVhQbyCDRC99')
  })
  it('como funciona fala em cinco peças', () => {
    expect(html).toContain('Cinco peças')
  })
  it('não publica preço, prazo, número de WhatsApp nem condição de fidelidade', () => {
    expect(html).toContain('Ainda não há preço fechado')
    expect(html).toContain('ainda não há condição comercial publicada')
    expect(html).not.toMatch(/\d+\s*(dias|semanas) (para|de) implanta/i)
    expect(html).not.toMatch(/wa\.me|\(\d{2}\)\s?9?\d{4}-?\d{4}/)
    expect(html).not.toMatch(/sem fidelidade|multa/i)
  })
  it('o e-mail de contato já pede diagnóstico e lista de espera', () => {
    expect(html).toContain(encodeURIComponent('Diagnóstico e lista de espera do piloto'))
    expect(html).toContain(encodeURIComponent('pedir um diagnóstico e entrar na lista de espera'))
  })
  it('não traz nome pessoal nem rastreadores', () => {
    expect(html).not.toMatch(/Anny|Meireles|Meirelles/i)
    expect(html).not.toMatch(/googletagmanager|google-analytics|facebook\.net|hotjar/i)
  })
})
