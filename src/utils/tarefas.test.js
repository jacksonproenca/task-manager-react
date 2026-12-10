import { describe, expect, it } from 'vitest'
import {
  buscarTarefas,
  calcularEstatisticas,
  contarPendentesPorPrioridade,
  filtrarTarefas,
  ordenarTarefas,
} from './tarefas'

const timestamp = (ms) => ({ toMillis: () => ms })

const tarefas = [
  { id: '1', texto: 'Estudar React', concluida: false, prioridade: 'baixa', criadaEm: timestamp(1) },
  { id: '2', texto: 'Enviar currículo', concluida: true, prioridade: 'alta', criadaEm: timestamp(2) },
  { id: '3', texto: 'Revisar portfólio', concluida: false, prioridade: 'alta', criadaEm: timestamp(3) },
  { id: '4', texto: 'Tarefa antiga', concluida: false },
]

describe('calcularEstatisticas', () => {
  it('conta total, pendentes, concluídas e calcula o progresso', () => {
    expect(calcularEstatisticas(tarefas)).toEqual({
      total: 4,
      concluidas: 1,
      pendentes: 3,
      progresso: 25,
    })
  })

  it('retorna progresso 0 quando não há tarefas', () => {
    expect(calcularEstatisticas([]).progresso).toBe(0)
  })
})

describe('filtrarTarefas', () => {
  it('filtra apenas as pendentes', () => {
    expect(filtrarTarefas(tarefas, 'pendentes').map((t) => t.id)).toEqual(['1', '3', '4'])
  })

  it('filtra apenas as concluídas', () => {
    expect(filtrarTarefas(tarefas, 'concluidas').map((t) => t.id)).toEqual(['2'])
  })

  it('retorna todas com o filtro "todas"', () => {
    expect(filtrarTarefas(tarefas, 'todas')).toHaveLength(4)
  })
})

describe('ordenarTarefas', () => {
  it('coloca pendentes primeiro, depois por prioridade e por data mais recente', () => {
    expect(ordenarTarefas(tarefas).map((t) => t.id)).toEqual(['3', '4', '1', '2'])
  })

  it('não altera o array original', () => {
    const copia = [...tarefas]
    ordenarTarefas(tarefas)
    expect(tarefas).toEqual(copia)
  })
})

describe('buscarTarefas', () => {
  it('encontra tarefas ignorando maiúsculas e acentos', () => {
    expect(buscarTarefas(tarefas, 'CURRICULO').map((t) => t.id)).toEqual(['2'])
    expect(buscarTarefas(tarefas, 'portfolio').map((t) => t.id)).toEqual(['3'])
  })

  it('retorna todas quando a busca está vazia', () => {
    expect(buscarTarefas(tarefas, '   ')).toHaveLength(4)
  })
})

describe('contarPendentesPorPrioridade', () => {
  it('conta só as pendentes e trata tarefas sem prioridade como média', () => {
    expect(contarPendentesPorPrioridade(tarefas)).toEqual({ alta: 1, media: 1, baixa: 1 })
  })
})
