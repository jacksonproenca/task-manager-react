import Icone from './Icone'
import Marca from './Marca'

function ErroConfiguracao() {
  return (
    <main className="tela-erro">
      <div className="card">
        <Marca />
        <div className="tela-erro-titulo">
          <Icone nome="alerta" tamanho={22} />
          <h1>Firebase não configurado</h1>
        </div>
        <p className="texto-suave">
          As variáveis <code>VITE_FIREBASE_*</code> não foram encontradas. Em desenvolvimento,
          copie o <code>.env.example</code> para <code>.env</code> e preencha os dados. Em produção,
          cadastre as mesmas variáveis no painel da hospedagem e publique de novo.
        </p>
      </div>
    </main>
  )
}

export default ErroConfiguracao
