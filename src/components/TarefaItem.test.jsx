import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import TarefaItem from './TarefaItem'

const tarefa = { id: 'abc', texto: 'Estudar React', concluida: false, prioridade: 'media' }

function renderizar(props = {}) {
  const acoes = {
    aoAlternar: vi.fn(),
    aoEditar: vi.fn().mockResolvedValue(true),
    aoExcluir: vi.fn(),
  }
  render(
    <ul>
      <TarefaItem tarefa={tarefa} {...acoes} {...props} />
    </ul>
  )
  return acoes
}

describe('TarefaItem', () => {
  it('marca a tarefa como concluída pelo checkbox', async () => {
    const { aoAlternar } = renderizar()
    await userEvent.click(screen.getByRole('checkbox', { name: 'Estudar React' }))
    expect(aoAlternar).toHaveBeenCalledWith(tarefa)
  })

  it('edita o texto e a prioridade na própria linha', async () => {
    const { aoEditar } = renderizar()
    const usuario = userEvent.setup()

    await usuario.click(screen.getByRole('button', { name: 'Editar' }))
    const campo = screen.getByLabelText('Texto da tarefa')
    await usuario.clear(campo)
    await usuario.type(campo, 'Estudar React com testes')
    await usuario.selectOptions(screen.getByLabelText('Prioridade'), 'alta')
    await usuario.click(screen.getByRole('button', { name: 'Salvar' }))

    expect(aoEditar).toHaveBeenCalledWith('abc', {
      texto: 'Estudar React com testes',
      prioridade: 'alta',
    })
    expect(screen.queryByLabelText('Texto da tarefa')).not.toBeInTheDocument()
  })

  it('pede confirmação antes de excluir', async () => {
    const { aoExcluir } = renderizar()
    const usuario = userEvent.setup()

    await usuario.click(screen.getByRole('button', { name: 'Excluir' }))
    expect(aoExcluir).not.toHaveBeenCalled()

    await usuario.click(screen.getByRole('button', { name: 'Sim, excluir' }))
    expect(aoExcluir).toHaveBeenCalledWith('abc')
  })
})
