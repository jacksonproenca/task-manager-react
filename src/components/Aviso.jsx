import Icone from './Icone'

// Mensagem de feedback exibida na tela (substitui os alert())
function Aviso({ mensagem, aoFechar }) {
  if (!mensagem) return null

  const ehErro = mensagem.tipo === 'erro'

  return (
    <div className={`aviso aviso-${mensagem.tipo}`} role={ehErro ? 'alert' : 'status'}>
      <Icone nome={ehErro ? 'alerta' : 'concluido'} />
      <span className="aviso-texto">{mensagem.texto}</span>
      {aoFechar && (
        <button type="button" className="aviso-fechar" onClick={aoFechar} aria-label="Fechar aviso">
          <Icone nome="fechar" tamanho={16} />
        </button>
      )}
    </div>
  )
}

export default Aviso
