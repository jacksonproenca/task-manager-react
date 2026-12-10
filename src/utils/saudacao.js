export function saudacaoPorHorario(data = new Date()) {
  const hora = data.getHours()
  if (hora < 5) return 'Boa noite'
  if (hora < 12) return 'Bom dia'
  if (hora < 18) return 'Boa tarde'
  return 'Boa noite'
}

export function primeiroNome(usuario) {
  const nome = usuario.displayName?.trim().split(/\s+/)[0]
  if (nome) return nome
  return usuario.email?.split('@')[0] ?? 'você'
}

export function formatarDataExtenso(data = new Date()) {
  const texto = data.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}
