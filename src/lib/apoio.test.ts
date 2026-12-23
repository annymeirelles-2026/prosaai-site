import { describe, expect, it } from 'vitest'
import { calcular, ENTRADAS_INICIAIS, SUPOSICOES_INICIAIS } from './calculos'
import { montarCsv } from './csv'
import { linkWhatsApp, mensagemDiagnostico, numeroValido } from './whatsapp'
import { contraste } from './contraste'
import { cores } from './paleta'
import { tempo } from './formatar'

describe('CSV', () => {
  const csv = montarCsv(ENTRADAS_INICIAIS, SUPOSICOES_INICIAIS, calcular(ENTRADAS_INICIAIS, SUPOSICOES_INICIAIS), new Date(2026, 11, 12))
  it('começa com BOM e usa ponto e vírgula com vírgula decimal', () => {
    expect(csv.charCodeAt(0)).toBe(0xfeff)
    expect(csv).toContain('Contatos por mês;300,00')
  })
  it('traz o aviso de estimativa', () => {
    expect(csv).toContain('Não é promessa de resultado')
  })
})

describe('WhatsApp', () => {
  it('recusa número vazio ou fora do formato', () => {
    expect(numeroValido('')).toBeNull()
    expect(numeroValido('21999999999')).toBeNull()
    expect(linkWhatsApp('', 'oi')).toBeNull()
  })
  it('monta o link com a mensagem codificada', () => {
    expect(numeroValido('+55 (21) 90000-0000')).toBe('5521900000000')
    expect(linkWhatsApp('5521900000000', 'Olá, tudo?')).toBe('https://wa.me/5521900000000?text=Ol%C3%A1%2C%20tudo%3F')
  })
  it('a mensagem do diagnóstico leva os números simulados', () => {
    const m = mensagemDiagnostico(ENTRADAS_INICIAIS, calcular(ENTRADAS_INICIAIS, SUPOSICOES_INICIAIS))
    expect(m).toContain('300 contatos')
    expect(m).toContain('2 h')
  })
})

describe('formatação de tempo', () => {
  it('mostra minutos e horas', () => {
    expect(tempo(1)).toBe('1 min')
    expect(tempo(90)).toBe('1 h 30 min')
    expect(tempo(1440)).toBe('24 h')
  })
})

describe('contraste da paleta (WCAG AA)', () => {
  it('texto comum passa de 4,5:1', () => {
    expect(contraste(cores.grafite, cores.linho)).toBeGreaterThan(4.5)
    expect(contraste(cores.grafiteSuave, cores.linho)).toBeGreaterThan(4.5)
    expect(contraste(cores.petroleo, cores.linho)).toBeGreaterThan(4.5)
    expect(contraste(cores.branco, cores.petroleo)).toBeGreaterThan(4.5)
    expect(contraste(cores.terracotaTexto, cores.linho)).toBeGreaterThan(4.5)
    expect(contraste(cores.terracotaTexto, cores.areia)).toBeGreaterThan(4.5)
    expect(contraste(cores.grafite, cores.terracota)).toBeGreaterThan(4.5)
    expect(contraste(cores.noite, cores.turquesa)).toBeGreaterThan(4.5)
    expect(contraste(cores.areia, cores.petroleoEscuro)).toBeGreaterThan(4.5)
  })
  it('linha do gráfico passa de 3:1; terracota fica só como fundo de botão com texto grafite', () => {
    expect(contraste(cores.cinzaLinha, cores.linho)).toBeGreaterThan(3)
    expect(contraste(cores.terracota, cores.linho)).toBeGreaterThan(2.9)
  })
})

import { contato, emailValido } from './contato'

describe('contato', () => {
  it('usa o WhatsApp quando há número', () => {
    expect(contato('oi', '5521900000000', 'a@b.com')?.canal).toBe('whatsapp')
  })
  it('sem número, abre e-mail com a mensagem pronta', () => {
    const c = contato('Olá, tudo?', '', 'prosa.ai26@gmail.com')
    expect(c?.canal).toBe('email')
    // sem piloto fechado: assunto de contato
    expect(c?.href).toBe(`mailto:prosa.ai26@gmail.com?subject=${encodeURIComponent('Contato pelo site da Prosa Aí')}&body=Ol%C3%A1%2C%20tudo%3F`)
  })
  it('sem número e sem e-mail válido, não há contato', () => {
    expect(contato('oi', '', '')).toBeNull()
    expect(emailValido('a@b.com?bcc=x@y.com')).toBeNull()
  })
})
