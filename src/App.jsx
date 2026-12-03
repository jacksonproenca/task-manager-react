
import { useState, useEffect } from 'react'
import { auth, db } from './firebase'

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  } from 'firebase/auth'

import {
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc
} from 'firebase/firestore'

import './App.css'

function App() {
  // ESTADOS




  const [usuario, setUsuario] = useState(null)
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [modoCadastro, setModoCadastro] = useState(false)

  const [tarefa, setTarefa] = useState('')
  const [tarefas, setTarefas] = useState([])
  const [prioridade, setPrioridade] = useState('media')

  const [filtro, setFiltro] = useState('todas')
  const [pagina, setPagina] = useState('dashboard')
  const [carregando, setCarregando] = useState(true)

  // VERIFICAR LOGIN
  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (user) => {
      setUsuario(user)
      setCarregando(false)
    })

    return () => cancelar()
  }, [])

  // CADASTRAR OU ENTRAR
  async function entrar() {
    if (!email.trim() || !senha) {
      alert('Preencha e-mail e senha.')
      return
    }

    try {
      if (modoCadastro) {
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          senha
        )
      } else {
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          senha
        )
      }

      setEmail('')
      setSenha('')
    } catch (erro) {
      console.error('Erro na autenticação:', erro)

      if (
        erro.code === 'auth/invalid-credential' ||
        erro.code === 'auth/wrong-password' ||
        erro.code === 'auth/user-not-found'
      ) {
        alert('E-mail ou senha incorretos. Verifique seus dados e tente novamente.')
      } else if (erro.code === 'auth/email-already-in-use') {
        alert('Este e-mail já possui uma conta. Faça login.')
      } else if (erro.code === 'auth/weak-password') {
        alert('A senha precisa ter pelo menos 6 caracteres.')
      } else if (erro.code === 'auth/invalid-email') {
        alert('Digite um endereço de e-mail válido.')
      } else if (erro.code === 'auth/too-many-requests') {
        alert('Muitas tentativas. Aguarde um pouco e tente novamente.')
      } else {
        alert('Não foi possível realizar a operação. Tente novamente.')
      }
    }
  }

  // RECUPERAR SENHA
  async function recuperarSenha() {
    if (!email.trim()) {
      alert('Digite seu e-mail para recuperar a senha.')
      return
    }

    try {
      await sendPasswordResetEmail(auth, email.trim())
      alert('Se houver uma conta cadastrada com esse e-mail, você receberá um link de recuperação.')
    } catch (erro) {
      console.error('Erro ao recuperar senha:', erro)

      if (erro.code === 'auth/invalid-email') {
        alert('Digite um e-mail válido.')
      } else {
        alert('Não foi possível enviar o e-mail. Verifique o endereço e tente novamente.')
      }
    }
  }

  // SAIR
  async function sair() {
    try {
      await signOut(auth)
      setTarefas([])
      setPagina('dashboard')
      setFiltro('todas')
    } catch (erro) {
      console.error(erro)
      alert('Não foi possível sair da conta.')
    }
  }
  // REFERÊNCIA DAS TAREFAS
  const tarefasRef = usuario
    ? collection(db, 'usuarios', usuario.uid, 'tarefas')
    : null

  // CARREGAR TAREFAS
  useEffect(() => {
    if (!usuario) {
      setTarefas([])
      return
    }

    const referencia = collection(
      db,
      'usuarios',
      usuario.uid,
      'tarefas'
    )

    const cancelar = onSnapshot(
      referencia,
      (snapshot) => {
        const lista = snapshot.docs.map((documento) => ({
          id: documento.id,
          ...documento.data()
        }))

        setTarefas(lista)
      },
      (erro) => {
        console.error(erro)
        alert('Erro ao carregar tarefas.')
      }
    )

    return () => cancelar()
  }, [usuario])

  // ADICIONAR TAREFA
  async function adicionarTarefa() {
    if (!tarefa.trim()) {
      alert('Digite uma tarefa!')
      return
    }

    if (!tarefasRef) return

    try {
      await addDoc(tarefasRef, {
        texto: tarefa.trim(),
        concluida: false,
        prioridade: prioridade
      })

      setTarefa('')
      setPrioridade('media')
    } catch (erro) {
      console.error(erro)
      alert('Erro ao adicionar tarefa.')
    }
  }

  // CONCLUIR OU DESFAZER
  async function concluirTarefa(id, concluida) {
    try {
      await updateDoc(
        doc(db, 'usuarios', usuario.uid, 'tarefas', id),
        {
          concluida: !concluida
        }
      )
    } catch (erro) {
      console.error(erro)
      alert('Erro ao atualizar tarefa.')
    }
  }

  // EDITAR TAREFA
  async function editarTarefa(item) {
    const novoTexto = prompt(
      'Editar tarefa:',
      item.texto
    )

    if (novoTexto === null || !novoTexto.trim()) {
      return
    }

    const novaPrioridade = prompt(
      'Digite a prioridade: alta, media ou baixa',
      item.prioridade || 'media'
    )

    if (!novaPrioridade) return

    const prioridadeFormatada =
      novaPrioridade.toLowerCase().trim()

    if (
      !['alta', 'media', 'baixa'].includes(
        prioridadeFormatada
      )
    ) {
      alert('Prioridade inválida!')
      return
    }

    try {
      await updateDoc(
        doc(db, 'usuarios', usuario.uid, 'tarefas', item.id),
        {
          texto: novoTexto.trim(),
          prioridade: prioridadeFormatada
        }
      )
    } catch (erro) {
      console.error(erro)
      alert('Erro ao editar tarefa.')
    }
  }

  // EXCLUIR TAREFA
  async function excluirTarefa(id) {
    if (!window.confirm('Deseja excluir esta tarefa?')) {
      return
    }

    try {
      await deleteDoc(
        doc(db, 'usuarios', usuario.uid, 'tarefas', id)
      )
    } catch (erro) {
      console.error(erro)
      alert('Erro ao excluir tarefa.')
    }
  }

  // CARREGAMENTO
  if (carregando) {
    return <p>Carregando...</p>
  }

  // TELA DE LOGIN
  if (!usuario) {
    return (
      <div className="container">
        <h1>📋 Task Manager</h1>
        <p>Organize suas tarefas diárias</p>

        <h2>
          {modoCadastro ? 'Criar conta' : 'Entrar'}
        </h2>

        <div className="formulario">
          <input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Sua senha (mínimo 6 caracteres)"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          <button onClick={entrar}>
            {modoCadastro ? 'Cadastrar' : 'Entrar'}
          </button>
        </div>

        {!modoCadastro && (
          <button onClick={recuperarSenha}>
            Esqueci minha senha
          </button>
        )}

        <p>
          {modoCadastro
            ? 'Já possui uma conta?'
            : 'Ainda não possui uma conta?'}
        </p>

        <button
          onClick={() => setModoCadastro(!modoCadastro)}
        >
          {modoCadastro ? 'Fazer login' : 'Criar minha conta'}
        </button>
      </div>
    )
  }

  // ESTATÍSTICAS
  const totalTarefas = tarefas.length

  const concluidas = tarefas.filter(
    (item) => item.concluida
  ).length

  const pendentes = totalTarefas - concluidas

  const progresso = totalTarefas === 0
    ? 0
    : Math.round((concluidas / totalTarefas) * 100)

  // FILTRAR TAREFAS
  const tarefasFiltradas = tarefas.filter((item) => {
    if (filtro === 'pendentes') {
      return !item.concluida
    }

    if (filtro === 'concluidas') {
      return item.concluida
    }

    return true
  })

  // ABRIR PÁGINA
  function abrirPagina(nome, novoFiltro = 'todas') {
    setPagina(nome)
    setFiltro(novoFiltro)
  }

  // TELA PRINCIPAL
  return (
    <div className="dashboard-layout">

      {/* MENU LATERAL */}
      <aside className="sidebar">

        <h2>📋 Task Manager</h2>

        <nav>
          <button
            className={pagina === 'dashboard' ? 'ativo' : ''}
            onClick={() => abrirPagina('dashboard')}
          >
            📊 Dashboard
          </button>

          <button
            className={pagina === 'tarefas' && filtro === 'todas' ? 'ativo' : ''}
            onClick={() => abrirPagina('tarefas', 'todas')}
          >
            📋 Minhas tarefas
          </button>

          <button
            className={pagina === 'tarefas' && filtro === 'pendentes' ? 'ativo' : ''}
            onClick={() => abrirPagina('tarefas', 'pendentes')}
          >
            ⏳ Pendentes
          </button>

          <button
            className={pagina === 'tarefas' && filtro === 'concluidas' ? 'ativo' : ''}
            onClick={() => abrirPagina('tarefas', 'concluidas')}
          >
            ✅ Concluídas
          </button>

        </nav>

        <button onClick={sair}>
          🚪 Sair da conta
        </button>

      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="conteudo-principal">

        <div className="container">

          <h1>
            {pagina === 'dashboard'
              ? '📊 Dashboard'
              : pagina === 'perfil'
              ? '👤 Meu Perfil'
              : filtro === 'pendentes'
              ? '⏳ Tarefas pendentes'
              : filtro === 'concluidas'
              ? '✅ Tarefas concluídas'
              : '📋 Minhas tarefas'}
          </h1>

          <p>Bem-vindo, {usuario.displayName || usuario.email}</p>

{/* MEU PERFIL */}


          {/* DASHBOARD */}
          {pagina === 'dashboard' && (
            <>
              <h2>Resumo das tarefas</h2>

              <div className="estatisticas">

                <div className="card-estatistica">
                  <h3>{totalTarefas}</h3>
                  <p>Total</p>
                </div>

                <div className="card-estatistica">
                  <h3>{pendentes}</h3>
                  <p>Pendentes</p>
                </div>

                <div className="card-estatistica">
                  <h3>{concluidas}</h3>
                  <p>Concluídas</p>
                </div>

              </div>

              <div className="progresso-container">

                <div className="progresso-info">
                  <span>Progresso das tarefas</span>
                  <strong>{progresso}%</strong>
                </div>

                <div className="barra-progresso">
                  <div
                    className="barra-progresso-preenchida"
                    style={{ width: `${progresso}%` }}
                  />
                </div>

                <p>
                  {concluidas} de {totalTarefas} tarefas concluídas
                </p>

              </div>

              <h2>Visão geral</h2>

              <p>
                Você possui {pendentes} tarefas pendentes
                e {concluidas} tarefas concluídas.
              </p>

              <button
                onClick={() => abrirPagina('tarefas', 'todas')}
              >
                Ver minhas tarefas
              </button>
            </>
          )}

          {/* MINHAS TAREFAS */}
          {pagina === 'tarefas' && (
            <>
              <div className="formulario">

                <input
                  type="text"
                  placeholder="Digite uma tarefa..."
                  value={tarefa}
                  onChange={(e) => setTarefa(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') adicionarTarefa()
                  }}
                />

                <select
                  value={prioridade}
                  onChange={(e) => setPrioridade(e.target.value)}
                >
                  <option value="alta">🔴 Alta</option>
                  <option value="media">🟡 Média</option>
                  <option value="baixa">🟢 Baixa</option>
                </select>

                <button onClick={adicionarTarefa}>
                  Adicionar
                </button>

              </div>

              <div className="estatisticas">

                <div className="card-estatistica">
                  <h3>{totalTarefas}</h3>
                  <p>Total</p>
                </div>

                <div className="card-estatistica">
                  <h3>{pendentes}</h3>
                  <p>Pendentes</p>
                </div>

                <div className="card-estatistica">
                  <h3>{concluidas}</h3>
                  <p>Concluídas</p>
                </div>

              </div>

              <div className="filtros">
                <button onClick={() => setFiltro('todas')}>
                  Todas
                </button>

                <button onClick={() => setFiltro('pendentes')}>
                  Pendentes
                </button>

                <button onClick={() => setFiltro('concluidas')}>
                  Concluídas
                </button>
              </div>

              {tarefasFiltradas.length === 0 ? (
                <p>Nenhuma tarefa encontrada.</p>
              ) : (
                <ul className="lista">

                  {tarefasFiltradas.map((item) => (
                    <li key={item.id}>

                      <div className="tarefa-info">

                        <span className={item.concluida ? 'concluida' : ''}>
                          {item.texto}
                        </span>

                        <span className={`prioridade ${item.prioridade || 'media'}`}>
                          {item.prioridade === 'alta'
                            ? '🔴 Alta'
                            : item.prioridade === 'baixa'
                            ? '🟢 Baixa'
                            : '🟡 Média'}
                        </span>

                      </div>

                      <button
                        onClick={() =>
                          concluirTarefa(item.id, item.concluida)
                        }
                      >
                        {item.concluida ? 'Desfazer' : 'Concluir'}
                      </button>

                      <button onClick={() => editarTarefa(item)}>
                        Editar
                      </button>

                      <button
                        className="excluir"
                        onClick={() => excluirTarefa(item.id)}
                      >
                        Excluir
                      </button>

                    </li>
                  ))}

                </ul>
              )}

            </>
          )}

        </div>

      </main>

    </div>
  )
}

export default App
