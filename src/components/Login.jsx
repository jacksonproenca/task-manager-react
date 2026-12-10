import { useState } from 'react'
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '../firebase'
import { traduzirErroAuth } from '../utils/mensagensErro'
import Aviso from './Aviso'
import BotaoTema from './BotaoTema'
import Icone from './Icone'
import Marca from './Marca'

const DESTAQUES = [
  'Prioridades alta, média e baixa',
  'Progresso do dia em um só lugar',
  'Sincronizado em tempo real em todos os dispositivos',
]

function Login({ tema, aoAlternarTema }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [modoCadastro, setModoCadastro] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [mensagem, setMensagem] = useState(null)

  async function enviarFormulario(evento) {
    evento.preventDefault()
    const emailLimpo = email.trim()

    if (!emailLimpo || !senha) {
      setMensagem({ tipo: 'erro', texto: 'Preencha e-mail e senha.' })
      return
    }

    setEnviando(true)
    setMensagem(null)

    try {
      if (modoCadastro) {
        await createUserWithEmailAndPassword(auth, emailLimpo, senha)
      } else {
        await signInWithEmailAndPassword(auth, emailLimpo, senha)
      }
      // Após o login, o useAuth troca a tela automaticamente
    } catch (erro) {
      console.error('Erro na autenticação:', erro)
      setMensagem({ tipo: 'erro', texto: traduzirErroAuth(erro) })
      setEnviando(false)
    }
  }

  async function recuperarSenha() {
    const emailLimpo = email.trim()

    if (!emailLimpo) {
      setMensagem({ tipo: 'erro', texto: 'Digite seu e-mail para recuperar a senha.' })
      return
    }

    try {
      await sendPasswordResetEmail(auth, emailLimpo)
      setMensagem({
        tipo: 'sucesso',
        texto: 'Se houver uma conta com esse e-mail, você receberá um link de recuperação.',
      })
    } catch (erro) {
      console.error('Erro ao recuperar senha:', erro)
      setMensagem({ tipo: 'erro', texto: traduzirErroAuth(erro) })
    }
  }

  function alternarModo() {
    setModoCadastro((atual) => !atual)
    setMensagem(null)
  }

  return (
    <main className="tela-login">
      <div className="tela-login-tema">
        <BotaoTema tema={tema} aoAlternar={aoAlternarTema} />
      </div>

      <section className="login-apresentacao" aria-label="Sobre o GerenciadorTarefa">
        <Marca tamanho={44} />
        <p className="login-chamada">Organize seu dia, uma tarefa de cada vez.</p>
        <ul className="login-destaques">
          {DESTAQUES.map((destaque) => (
            <li key={destaque}>
              <span className="login-destaque-icone">
                <Icone nome="check" tamanho={16} />
              </span>
              {destaque}
            </li>
          ))}
        </ul>
      </section>

      <section className="cartao-login">
        <div className="cartao-login-marca">
          <Marca tamanho={40} />
        </div>

        <h1>{modoCadastro ? 'Crie sua conta' : 'Bem-vindo de volta'}</h1>
        <p className="texto-suave">
          {modoCadastro ? 'Leva menos de um minuto.' : 'Entre para ver suas tarefas.'}
        </p>

        <Aviso mensagem={mensagem} aoFechar={() => setMensagem(null)} />

        <form className="formulario-login" onSubmit={enviarFormulario} noValidate>
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="voce@exemplo.com"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
          />

          <div className="rotulo-senha">
            <label htmlFor="senha">Senha</label>
            {!modoCadastro && (
              <button type="button" className="botao-link" onClick={recuperarSenha}>
                Esqueci minha senha
              </button>
            )}
          </div>
          <div className="campo-senha">
            <input
              id="senha"
              type={mostrarSenha ? 'text' : 'password'}
              autoComplete={modoCadastro ? 'new-password' : 'current-password'}
              placeholder="Mínimo de 6 caracteres"
              value={senha}
              onChange={(evento) => setSenha(evento.target.value)}
            />
            <button
              type="button"
              className="botao-icone"
              onClick={() => setMostrarSenha((atual) => !atual)}
              aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
              aria-pressed={mostrarSenha}
            >
              <Icone nome={mostrarSenha ? 'olhoFechado' : 'olho'} tamanho={18} />
            </button>
          </div>

          <button type="submit" className="botao-largo" disabled={enviando}>
            {enviando ? 'Aguarde...' : modoCadastro ? 'Criar conta' : 'Entrar'}
          </button>
        </form>

        <p className="alternar-modo">
          {modoCadastro ? 'Já possui uma conta?' : 'Ainda não possui uma conta?'}{' '}
          <button type="button" className="botao-link" onClick={alternarModo}>
            {modoCadastro ? 'Fazer login' : 'Criar minha conta'}
          </button>
        </p>
      </section>
    </main>
  )
}

export default Login
