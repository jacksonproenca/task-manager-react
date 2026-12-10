import { describe, expect, it } from 'vitest'
import { primeiroNome, saudacaoPorHorario } from './saudacao'

const as = (hora) => new Date(2026, 0, 1, hora)

describe('saudacaoPorHorario', () => {
  it('cumprimenta de acordo com o horário', () => {
    expect(saudacaoPorHorario(as(8))).toBe('Bom dia')
    expect(saudacaoPorHorario(as(14))).toBe('Boa tarde')
    expect(saudacaoPorHorario(as(21))).toBe('Boa noite')
    expect(saudacaoPorHorario(as(2))).toBe('Boa noite')
  })
})

describe('primeiroNome', () => {
  it('usa o primeiro nome do perfil', () => {
    expect(primeiroNome({ displayName: 'Maria Silva', email: 'maria@exemplo.com' })).toBe('Maria')
  })

  it('usa o início do e-mail quando não há nome', () => {
    expect(primeiroNome({ displayName: null, email: 'joao.dev@exemplo.com' })).toBe('joao.dev')
  })
})
