import { PRIORIDADES } from '../constants/prioridades'

function SeletorPrioridade({ id, valor, aoMudar }) {
  return (
    <select id={id} value={valor} onChange={(evento) => aoMudar(evento.target.value)}>
      {Object.entries(PRIORIDADES).map(([chave, { icone, rotulo }]) => (
        <option key={chave} value={chave}>
          {icone} {rotulo}
        </option>
      ))}
    </select>
  )
}

export default SeletorPrioridade
