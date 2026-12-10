import { useState } from 'react'
import { PRIORIDADE_PADRAO } from '../constants/prioridades'
import Icone from './Icone'
import SeletorPrioridade from './SeletorPrioridade'

function FormTarefa({ aoAdicionar }) {
  const [texto, setTexto] = useState('')
  const [prioridade, setPrioridade] = useState(PRIORIDADE_PADRAO)
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento) {
    evento.preventDefault()
    const textoLimpo = texto.trim()
    if (!textoLimpo) return

    setEnviando(true)
    const deuCerto = await aoAdicionar({ texto: textoLimpo, prioridade })
    setEnviando(false)

    if (deuCerto) {
      setTexto('')
      setPrioridade(PRIORIDADE_PADRAO)
    }
  }

  return (
    <form className="card formulario" onSubmit={enviar}>
      <div className="campo-tarefa">
        <Icone nome="mais" />
        <label htmlFor="nova-tarefa" className="sr-only">
          Nova tarefa
        </label>
        <input
          id="nova-tarefa"
          type="text"
          placeholder="O que você precisa fazer?"
          maxLength={200}
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
        />
      </div>

      <label htmlFor="prioridade-nova-tarefa" className="sr-only">
        Prioridade
      </label>
      <SeletorPrioridade id="prioridade-nova-tarefa" valor={prioridade} aoMudar={setPrioridade} />

      <button type="submit" disabled={enviando || !texto.trim()}>
        {enviando ? 'Adicionando...' : 'Adicionar'}
      </button>
    </form>
  )
}

export default FormTarefa
