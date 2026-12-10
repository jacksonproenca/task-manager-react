import { useState } from 'react'
import { PRIORIDADES, prioridadeOuPadrao } from '../constants/prioridades'
import { formatarDataCriacao } from '../utils/tarefas'
import Icone from './Icone'
import SeletorPrioridade from './SeletorPrioridade'

function TarefaItem({ tarefa, aoAlternar, aoEditar, aoExcluir }) {
  const [editando, setEditando] = useState(false)
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false)
  const [textoEditado, setTextoEditado] = useState(tarefa.texto)
  const chavePrioridade = prioridadeOuPadrao(tarefa.prioridade)
  const [prioridadeEditada, setPrioridadeEditada] = useState(chavePrioridade)

  const prioridade = PRIORIDADES[chavePrioridade]
  const dataCriacao = formatarDataCriacao(tarefa)

  function iniciarEdicao() {
    setTextoEditado(tarefa.texto)
    setPrioridadeEditada(chavePrioridade)
    setEditando(true)
  }

  async function salvarEdicao(evento) {
    evento.preventDefault()
    const textoLimpo = textoEditado.trim()
    if (!textoLimpo) return

    const deuCerto = await aoEditar(tarefa.id, { texto: textoLimpo, prioridade: prioridadeEditada })
    if (deuCerto) setEditando(false)
  }

  if (editando) {
    return (
      <li className={`tarefa editando borda-${prioridadeEditada}`}>
        <form className="formulario-edicao" onSubmit={salvarEdicao}>
          <label htmlFor={`editar-${tarefa.id}`} className="sr-only">
            Texto da tarefa
          </label>
          <input
            id={`editar-${tarefa.id}`}
            type="text"
            maxLength={200}
            value={textoEditado}
            onChange={(evento) => setTextoEditado(evento.target.value)}
            onKeyDown={(evento) => evento.key === 'Escape' && setEditando(false)}
            autoFocus
          />
          <label htmlFor={`prioridade-${tarefa.id}`} className="sr-only">
            Prioridade
          </label>
          <SeletorPrioridade
            id={`prioridade-${tarefa.id}`}
            valor={prioridadeEditada}
            aoMudar={setPrioridadeEditada}
          />
          <div className="acoes">
            <button type="submit" disabled={!textoEditado.trim()}>
              Salvar
            </button>
            <button type="button" className="secundario" onClick={() => setEditando(false)}>
              Cancelar
            </button>
          </div>
        </form>
      </li>
    )
  }

  return (
    <li className={`tarefa borda-${chavePrioridade}${tarefa.concluida ? ' tarefa-concluida' : ''}`}>
      <label className="tarefa-info">
        <input
          type="checkbox"
          className="checkbox"
          checked={tarefa.concluida}
          onChange={() => aoAlternar(tarefa)}
        />
        <span className="texto-tarefa">{tarefa.texto}</span>
      </label>

      <div className="tarefa-meta">
        <span className={`prioridade ${chavePrioridade}`}>{prioridade.rotulo}</span>
        {dataCriacao && (
          <span className="tarefa-data">
            <Icone nome="calendario" tamanho={14} />
            {dataCriacao}
          </span>
        )}
      </div>

      <div className="acoes">
        {confirmandoExclusao ? (
          <>
            <span className="pergunta-exclusao">Excluir?</span>
            <button type="button" className="excluir" onClick={() => aoExcluir(tarefa.id)}>
              Sim, excluir
            </button>
            <button type="button" className="secundario" onClick={() => setConfirmandoExclusao(false)}>
              Não
            </button>
          </>
        ) : (
          <>
            <button type="button" className="botao-icone" onClick={iniciarEdicao} aria-label="Editar" title="Editar">
              <Icone nome="lapis" tamanho={18} />
            </button>
            <button
              type="button"
              className="botao-icone perigo"
              onClick={() => setConfirmandoExclusao(true)}
              aria-label="Excluir"
              title="Excluir"
            >
              <Icone nome="lixeira" tamanho={18} />
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default TarefaItem
