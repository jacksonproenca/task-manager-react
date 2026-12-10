export const PRIORIDADES = {
  alta: { rotulo: 'Alta', icone: '🔴', peso: 0 },
  media: { rotulo: 'Média', icone: '🟡', peso: 1 },
  baixa: { rotulo: 'Baixa', icone: '🟢', peso: 2 },
}

export const PRIORIDADE_PADRAO = 'media'

export function ehPrioridadeValida(valor) {
  return Object.hasOwn(PRIORIDADES, valor)
}

// Tarefas antigas ou com valor inválido são tratadas como prioridade padrão
export function prioridadeOuPadrao(valor) {
  return ehPrioridadeValida(valor) ? valor : PRIORIDADE_PADRAO
}
