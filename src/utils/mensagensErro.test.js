import { describe, expect, it } from 'vitest'
import { traduzirErroAuth } from './mensagensErro'

describe('traduzirErroAuth', () => {
  it('traduz códigos conhecidos do Firebase', () => {
    expect(traduzirErroAuth({ code: 'auth/email-already-in-use' })).toBe(
      'Este e-mail já possui uma conta. Faça login.'
    )
  })

  it('usa uma mensagem genérica para códigos desconhecidos', () => {
    expect(traduzirErroAuth({ code: 'auth/qualquer-coisa' })).toMatch(/Tente novamente/)
    expect(traduzirErroAuth(undefined)).toMatch(/Tente novamente/)
  })
})
