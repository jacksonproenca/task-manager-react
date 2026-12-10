import { useMemo } from 'react'
import { PRIORIDADES, prioridadeOuPadrao } from '../constants/prioridades'
import { contarPendentesPorPrioridade, filtrarTarefas, ordenarTarefas } from '../utils/tarefas'
import AnelProgresso from './AnelProgresso'
import CardsEstatisticas from './CardsEstatisticas'
import Icone from './Icone'

const LIMITE_PROXIMAS = 5

function mensagemProgresso({ total, pendentes, progresso }) {
  if (total === 0) return 'Crie sua primeira tarefa para começar a acompanhar seu progresso.'
  if (progresso === 100) return 'Tudo concluído! Aproveite o tempo livre. 🎉'
  if (progresso >= 50) return `Falta pouco: ${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}.`
  return `Você tem ${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}. Vamos lá!`
}

function Dashboard({ tarefas, estatisticas, carregando, aoAlternar, aoNavegar }) {
  const { total, pendentes, concluidas } = estatisticas
  const porPrioridade = useMemo(() => contarPendentesPorPrioridade(tarefas), [tarefas])
  const proximas = useMemo(
    () => ordenarTarefas(filtrarTarefas(tarefas, 'pendentes')).slice(0, LIMITE_PROXIMAS),
    [tarefas]
  )

  const cards = [
    { chave: 'total', rotulo: 'Total de tarefas', valor: total, icone: 'lista', tom: 'primario' },
    { chave: 'pendentes', rotulo: 'Pendentes', valor: pendentes, icone: 'relogio', tom: 'alerta' },
    { chave: 'concluidas', rotulo: 'Concluídas', valor: concluidas, icone: 'concluido', tom: 'sucesso' },
    { chave: 'alta', rotulo: 'Alta prioridade', valor: porPrioridade.alta, icone: 'bandeira', tom: 'perigo' },
  ]

  return (
    <div className="dashboard">
      <CardsEstatisticas cards={cards} />

      <div className="dashboard-grade">
        <section className="card card-progresso" aria-labelledby="titulo-progresso">
          <h2 id="titulo-progresso">Seu progresso</h2>
          <AnelProgresso progresso={estatisticas.progresso} />
          <p className="texto-suave">
            {concluidas} de {total} {total === 1 ? 'tarefa concluída' : 'tarefas concluídas'}
          </p>
          <p className="mensagem-progresso">{mensagemProgresso(estatisticas)}</p>
        </section>

        <section className="card" aria-labelledby="titulo-prioridades">
          <h2 id="titulo-prioridades">Pendentes por prioridade</h2>
          <ul className="lista-prioridades">
            {Object.entries(PRIORIDADES).map(([chave, { rotulo }]) => {
              const quantidade = porPrioridade[chave]
              const largura = pendentes === 0 ? 0 : Math.round((quantidade / pendentes) * 100)
              return (
                <li key={chave}>
                  <div className="lista-prioridades-info">
                    <span className={`ponto ponto-${chave}`} aria-hidden="true" />
                    <span>{rotulo}</span>
                    <strong>{quantidade}</strong>
                  </div>
                  <div className="barra" aria-hidden="true">
                    <div className={`barra-preenchida fundo-${chave}`} style={{ width: `${largura}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="card card-proximas" aria-labelledby="titulo-proximas">
          <div className="card-titulo">
            <h2 id="titulo-proximas">Próximas tarefas</h2>
            {pendentes > 0 && (
              <button type="button" className="botao-link" onClick={() => aoNavegar('tarefas', 'pendentes')}>
                Ver todas
                <Icone nome="seta" tamanho={16} />
              </button>
            )}
          </div>

          {carregando ? (
            <p className="texto-suave">Carregando tarefas...</p>
          ) : proximas.length === 0 ? (
            <div className="estado-vazio compacto">
              <Icone nome="concluido" tamanho={32} />
              <p>{total === 0 ? 'Nenhuma tarefa ainda.' : 'Nenhuma tarefa pendente!'}</p>
              <button type="button" className="secundario botao-com-icone" onClick={() => aoNavegar('tarefas')}>
                <Icone nome="mais" tamanho={18} />
                Adicionar tarefa
              </button>
            </div>
          ) : (
            <ul className="lista-proximas">
              {proximas.map((tarefa) => {
                const chave = prioridadeOuPadrao(tarefa.prioridade)
                return (
                  <li key={tarefa.id}>
                    <label>
                      <input
                        type="checkbox"
                        className="checkbox"
                        checked={false}
                        onChange={() => aoAlternar(tarefa)}
                      />
                      <span className="texto-tarefa">{tarefa.texto}</span>
                    </label>
                    <span className={`prioridade ${chave}`}>{PRIORIDADES[chave].rotulo}</span>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

export default Dashboard
