import { signOut } from 'firebase/auth'
import { useMemo, useState } from 'react'
import { auth } from '../firebase'
import { useTarefas } from '../hooks/useTarefas'
import { atualizarTarefa, criarTarefa, excluirTarefa } from '../services/tarefasService'
import { formatarDataExtenso, primeiroNome, saudacaoPorHorario } from '../utils/saudacao'
import { buscarTarefas, calcularEstatisticas, filtrarTarefas, ordenarTarefas } from '../utils/tarefas'
import Aviso from './Aviso'
import Dashboard from './Dashboard'
import Icone from './Icone'
import PaginaTarefas from './PaginaTarefas'
import Sidebar from './Sidebar'

const TITULOS = {
  dashboard: 'Visão geral',
  todas: 'Minhas tarefas',
  pendentes: 'Tarefas pendentes',
  concluidas: 'Tarefas concluídas',
}

function AreaLogada({ usuario, tema, aoAlternarTema }) {
  const [pagina, setPagina] = useState('dashboard')
  const [filtro, setFiltro] = useState('todas')
  const [busca, setBusca] = useState('')
  const [mensagem, setMensagem] = useState(null)
  const { tarefas, carregando, erro } = useTarefas(usuario.uid)

  const estatisticas = useMemo(() => calcularEstatisticas(tarefas), [tarefas])
  const tarefasVisiveis = useMemo(
    () => ordenarTarefas(buscarTarefas(filtrarTarefas(tarefas, filtro), busca)),
    [tarefas, filtro, busca]
  )

  // Executa uma operação no Firestore e mostra um aviso se der erro.
  // Retorna true/false para o componente saber se pode limpar o formulário.
  async function executar(operacao, mensagemErro) {
    try {
      await operacao()
      setMensagem(null)
      return true
    } catch (erroOperacao) {
      console.error(mensagemErro, erroOperacao)
      setMensagem({ tipo: 'erro', texto: mensagemErro })
      return false
    }
  }

  const acoes = {
    adicionar: (dados) =>
      executar(() => criarTarefa(usuario.uid, dados), 'Erro ao adicionar tarefa.'),
    alternar: (tarefa) =>
      executar(
        () => atualizarTarefa(usuario.uid, tarefa.id, { concluida: !tarefa.concluida }),
        'Erro ao atualizar tarefa.'
      ),
    editar: (id, dados) =>
      executar(() => atualizarTarefa(usuario.uid, id, dados), 'Erro ao editar tarefa.'),
    excluir: (id) => executar(() => excluirTarefa(usuario.uid, id), 'Erro ao excluir tarefa.'),
  }

  function navegar(novaPagina, novoFiltro = 'todas') {
    setPagina(novaPagina)
    setFiltro(novoFiltro)
    setBusca('')
  }

  async function sair() {
    try {
      await signOut(auth)
    } catch (erroSaida) {
      console.error(erroSaida)
      setMensagem({ tipo: 'erro', texto: 'Não foi possível sair da conta.' })
    }
  }

  const ehDashboard = pagina === 'dashboard'

  return (
    <div className="layout">
      <Sidebar
        pagina={pagina}
        filtro={filtro}
        estatisticas={estatisticas}
        usuario={usuario}
        tema={tema}
        aoAlternarTema={aoAlternarTema}
        aoNavegar={navegar}
        aoSair={sair}
      />

      <main className="conteudo">
        <header className="cabecalho">
          <div>
            <p className="cabecalho-data">{formatarDataExtenso()}</p>
            <h1>{ehDashboard ? `${saudacaoPorHorario()}, ${primeiroNome(usuario)}!` : TITULOS[filtro]}</h1>
            <p className="cabecalho-subtitulo">
              {ehDashboard
                ? 'Aqui está o resumo do seu dia.'
                : 'Adicione, organize e conclua suas tarefas.'}
            </p>
          </div>

          {ehDashboard && (
            <button type="button" className="botao-com-icone" onClick={() => navegar('tarefas')}>
              <Icone nome="mais" />
              Nova tarefa
            </button>
          )}
        </header>

        <Aviso mensagem={erro ? { tipo: 'erro', texto: erro } : null} />
        <Aviso mensagem={mensagem} aoFechar={() => setMensagem(null)} />

        {ehDashboard ? (
          <Dashboard
            tarefas={tarefas}
            estatisticas={estatisticas}
            carregando={carregando}
            aoAlternar={acoes.alternar}
            aoNavegar={navegar}
          />
        ) : (
          <PaginaTarefas
            tarefas={tarefasVisiveis}
            estatisticas={estatisticas}
            filtro={filtro}
            aoMudarFiltro={setFiltro}
            busca={busca}
            aoMudarBusca={setBusca}
            carregando={carregando}
            acoes={acoes}
          />
        )}
      </main>
    </div>
  )
}

export default AreaLogada
