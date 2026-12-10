import { FILTROS } from '../utils/tarefas'
import FormTarefa from './FormTarefa'
import Icone from './Icone'
import TarefaItem from './TarefaItem'

const CONTADOR_FILTRO = { todas: 'total', pendentes: 'pendentes', concluidas: 'concluidas' }

const MENSAGEM_LISTA_VAZIA = {
  todas: { titulo: 'Nenhuma tarefa por aqui', texto: 'Adicione a primeira tarefa no campo acima.' },
  pendentes: { titulo: 'Nenhuma tarefa pendente', texto: 'Bom trabalho! Você está em dia. 🎉' },
  concluidas: { titulo: 'Nada concluído ainda', texto: 'Marque uma tarefa como feita e ela aparece aqui.' },
}

function ListaCarregando() {
  return (
    <ul className="lista" aria-busy="true" aria-label="Carregando tarefas">
      {[1, 2, 3].map((item) => (
        <li key={item} className="tarefa esqueleto" aria-hidden="true" />
      ))}
    </ul>
  )
}

function EstadoVazio({ filtro, busca }) {
  const { titulo, texto } = busca.trim()
    ? { titulo: 'Nenhum resultado', texto: `Nenhuma tarefa encontrada para “${busca.trim()}”.` }
    : MENSAGEM_LISTA_VAZIA[filtro]

  return (
    <div className="estado-vazio">
      <Icone nome={busca.trim() ? 'busca' : 'lista'} tamanho={36} />
      <strong>{titulo}</strong>
      <p>{texto}</p>
    </div>
  )
}

function PaginaTarefas({ tarefas, estatisticas, filtro, aoMudarFiltro, busca, aoMudarBusca, carregando, acoes }) {
  return (
    <div className="pagina-tarefas">
      <FormTarefa aoAdicionar={acoes.adicionar} />

      <div className="barra-ferramentas">
        <div className="abas" role="group" aria-label="Filtrar tarefas">
          {Object.entries(FILTROS).map(([chave, rotulo]) => (
            <button
              key={chave}
              type="button"
              className={filtro === chave ? 'aba ativa' : 'aba'}
              aria-pressed={filtro === chave}
              onClick={() => aoMudarFiltro(chave)}
            >
              {rotulo}
              <span className="contador">{estatisticas[CONTADOR_FILTRO[chave]]}</span>
            </button>
          ))}
        </div>

        <div className="campo-busca">
          <Icone nome="busca" tamanho={18} />
          <label htmlFor="buscar-tarefas" className="sr-only">
            Buscar tarefas
          </label>
          <input
            id="buscar-tarefas"
            type="search"
            placeholder="Buscar tarefas..."
            value={busca}
            onChange={(evento) => aoMudarBusca(evento.target.value)}
          />
        </div>
      </div>

      {carregando ? (
        <ListaCarregando />
      ) : tarefas.length === 0 ? (
        <EstadoVazio filtro={filtro} busca={busca} />
      ) : (
        <ul className="lista">
          {tarefas.map((tarefa) => (
            <TarefaItem
              key={tarefa.id}
              tarefa={tarefa}
              aoAlternar={acoes.alternar}
              aoEditar={acoes.editar}
              aoExcluir={acoes.excluir}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default PaginaTarefas
