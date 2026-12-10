import AreaLogada from './components/AreaLogada'
import ErroConfiguracao from './components/ErroConfiguracao'
import Login from './components/Login'
import { Logo } from './components/Marca'
import { firebaseConfigurado } from './firebase'
import { useAuth } from './hooks/useAuth'
import { useTema } from './hooks/useTema'
import './App.css'

function App() {
  const { usuario, carregando } = useAuth()
  const { tema, alternarTema } = useTema()

  if (!firebaseConfigurado) return <ErroConfiguracao />

  if (carregando) {
    return (
      <div className="tela-carregando" role="status">
        <Logo tamanho={48} />
        <span className="spinner" aria-hidden="true" />
        <span className="sr-only">Carregando...</span>
      </div>
    )
  }

  // A key faz o React recriar a área logada ao trocar de conta,
  // zerando página, filtro e mensagens do usuário anterior.
  return usuario ? (
    <AreaLogada key={usuario.uid} usuario={usuario} tema={tema} aoAlternarTema={alternarTema} />
  ) : (
    <Login tema={tema} aoAlternarTema={alternarTema} />
  )
}

export default App
