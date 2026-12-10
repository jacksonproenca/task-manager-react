import { PRIORIDADES, prioridadeOuPadrao } from '../constants/prioridades'

export const FILTROS = {
  todas: 'Todas',
  pendentes: 'Pendentes',
  concluidas: 'Concluídas',
}

export function calcularEstatisticas(tarefas) {
  const total = tarefas.length
  const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length
  const pendentes = total - concluidas
  const progresso = total === 0 ? 0 : Math.round((concluidas / total) * 100)

  return { total, concluidas, pendentes, progresso }
}

export function filtrarTarefas(tarefas, filtro) {
  if (filtro === 'pendentes') return tarefas.filter((tarefa) => !tarefa.concluida)
  if (filtro === 'concluidas') return tarefas.filter((tarefa) => tarefa.concluida)
  return tarefas
}

function pesoPrioridade(tarefa) {
  return PRIORIDADES[prioridadeOuPadrao(tarefa.prioridade)].peso
}

function dataCriacao(tarefa) {
  // createdAt vem do Firestore como Timestamp; tarefas antigas podem não ter esse campo
  return tarefa.criadaEm?.toMillis?.() ?? 0
}

// Ordem: pendentes primeiro, depois por prioridade e, por fim, as mais recentes
export function ordenarTarefas(tarefas) {
  return [...tarefas].sort((a, b) => {
    if (a.concluida !== b.concluida) return a.concluida ? 1 : -1

    const diferencaPrioridade = pesoPrioridade(a) - pesoPrioridade(b)
    if (diferencaPrioridade !== 0) return diferencaPrioridade

    return dataCriacao(b) - dataCriacao(a)
  })
}

// Remove acentos e ignora maiúsculas para a busca ("reuniao" encontra "Reunião")
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

export function buscarTarefas(tarefas, termo) {
  const termoNormalizado = normalizar(termo.trim())
  if (!termoNormalizado) return tarefas
  return tarefas.filter((tarefa) => normalizar(tarefa.texto ?? '').includes(termoNormalizado))
}

// Quantas tarefas pendentes existem em cada prioridade
export function contarPendentesPorPrioridade(tarefas) {
  const contagem = Object.fromEntries(Object.keys(PRIORIDADES).map((chave) => [chave, 0]))

  for (const tarefa of tarefas) {
    if (tarefa.concluida) continue
    contagem[prioridadeOuPadrao(tarefa.prioridade)] += 1
  }

  return contagem
}

export function formatarDataCriacao(tarefa) {
  // Logo após criar, o Firestore ainda não devolveu o horário do servidor
  const data = tarefa.criadaEm?.toDate?.()
  if (!data) return null
  return data.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '')
}
