import Icone from './Icone'

function CardsEstatisticas({ cards }) {
  return (
    <div className="estatisticas">
      {cards.map((card) => (
        <div key={card.chave} className={`card card-estatistica tom-${card.tom}`}>
          <span className="card-estatistica-icone">
            <Icone nome={card.icone} tamanho={22} />
          </span>
          <div>
            <strong>{card.valor}</strong>
            <span>{card.rotulo}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default CardsEstatisticas
