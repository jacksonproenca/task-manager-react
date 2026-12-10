import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import FormTarefa from './FormTarefa'

describe('FormTarefa', () => {
  it('envia o texto sem espaços extras e limpa o campo depois', async () => {
    const aoAdicionar = vi.fn().mockResolvedValue(true)
    const usuario = userEvent.setup()
    render(<FormTarefa aoAdicionar={aoAdicionar} />)

    const campo = screen.getByLabelText('Nova tarefa')
    await usuario.type(campo, '  Estudar testes  ')
    await usuario.selectOptions(screen.getByLabelText('Prioridade'), 'alta')
    await usuario.click(screen.getByRole('button', { name: 'Adicionar' }))

    expect(aoAdicionar).toHaveBeenCalledWith({ texto: 'Estudar testes', prioridade: 'alta' })
    expect(campo).toHaveValue('')
  })

  it('desabilita o botão enquanto o campo está vazio', () => {
    render(<FormTarefa aoAdicionar={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Adicionar' })).toBeDisabled()
  })

  it('mantém o texto se a gravação falhar', async () => {
    const aoAdicionar = vi.fn().mockResolvedValue(false)
    const usuario = userEvent.setup()
    render(<FormTarefa aoAdicionar={aoAdicionar} />)

    await usuario.type(screen.getByLabelText('Nova tarefa'), 'Tarefa importante{Enter}')

    expect(screen.getByLabelText('Nova tarefa')).toHaveValue('Tarefa importante')
  })
})
