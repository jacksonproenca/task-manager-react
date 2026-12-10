import BotaoTema from './BotaoTema'
import Icone from './Icone'
import Marca from './Marca'

const ITENS_MENU = [
  { pagina: 'dashboard', filtro: 'todas', rotulo: 'Visão geral', icone: 'painel' },
  { pagina: 'tarefas', filtro: 'todas', rotulo: 'Minhas tarefas', icone: 'lista', contador: 'total' },
  { pagina: 'tarefas', filtro: 'pendentes', rotulo: 'Pendentes', icone: 'relogio', contador: 'pendentes' },
  { pagina: 'tarefas', filtro: 'concluidas', rotulo: 'Concluídas', icone: 'concluido', contador: 'concluidas' },
]

function Sidebar({ pagina, filtro, estatisticas, usuario, tema, aoAlternarTema, aoNavegar, aoSair }) {
  function estaAtivo(item) {
    if (item.pagina === 'dashboard') return pagina === 'dashboard'
    return pagina === item.pagina && filtro === item.filtro
  }

  const identificacao = usuario.displayName || usuario.email
  const inicial = (identificacao || '?').charAt(0).toUpperCase()

  return (
    <aside className="sidebar">
      <div className="sidebar-marca">
        <Marca tamanho={34} />
      </div>

      <nav className="sidebar-nav" aria-label="Menu principal">
        {ITENS_MENU.map((item) => {
          const ativo = estaAtivo(item)
          return (
            <button
              key={`${item.pagina}-${item.filtro}`}
              type="button"
              className={ativo ? 'item-menu ativo' : 'item-menu'}
              aria-current={ativo ? 'page' : undefined}
              onClick={() => aoNavegar(item.pagina, item.filtro)}
            >
              <Icone nome={item.icone} />
              <span className="item-menu-rotulo">{item.rotulo}</span>
              {item.contador && <span className="contador">{estatisticas[item.contador]}</span>}
            </button>
          )
        })}
      </nav>

      <div className="sidebar-rodape">
        <div className="usuario">
          <span className="avatar" aria-hidden="true">
            {inicial}
          </span>
          <span className="usuario-email" title={identificacao}>
            {identificacao}
          </span>
        </div>

        <div className="sidebar-acoes">
          <BotaoTema tema={tema} aoAlternar={aoAlternarTema} />
          <button type="button" className="botao-icone botao-sair" onClick={aoSair} aria-label="Sair da conta" title="Sair da conta">
            <Icone nome="sair" />
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
