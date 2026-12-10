const RAIO = 52
const CIRCUNFERENCIA = 2 * Math.PI * RAIO

function AnelProgresso({ progresso }) {
  const deslocamento = CIRCUNFERENCIA * (1 - progresso / 100)

  return (
    <div
      className="anel-progresso"
      role="progressbar"
      aria-label="Progresso das tarefas"
      aria-valuenow={progresso}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <circle className="anel-trilho" cx="60" cy="60" r={RAIO} />
        <circle
          className="anel-preenchido"
          cx="60"
          cy="60"
          r={RAIO}
          strokeDasharray={CIRCUNFERENCIA}
          strokeDashoffset={deslocamento}
        />
      </svg>
      <div className="anel-centro">
        <strong>{progresso}%</strong>
        <span>concluído</span>
      </div>
    </div>
  )
}

export default AnelProgresso
