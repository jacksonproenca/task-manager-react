import Icone from './Icone'

function BotaoTema({ tema, aoAlternar }) {
  const escuro = tema === 'escuro'
  const rotulo = escuro ? 'Ativar tema claro' : 'Ativar tema escuro'

  return (
    <button type="button" className="botao-icone" onClick={aoAlternar} aria-label={rotulo} title={rotulo}>
      <Icone nome={escuro ? 'sol' : 'lua'} />
    </button>
  )
}

export default BotaoTema
