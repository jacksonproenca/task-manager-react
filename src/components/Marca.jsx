export function Logo({ tamanho = 36 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gradiente-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#gradiente-logo)" />
      <path
        d="M12 20.5l5.5 5.5L28.5 15"
        fill="none"
        stroke="#fff"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// Logo + nome do app
function Marca({ tamanho = 36 }) {
  return (
    <span className="marca">
      <Logo tamanho={tamanho} />
      <span className="marca-nome">
        Gerenciador<span>Tarefa</span>
      </span>
    </span>
  )
}

export default Marca
