import { useEffect, useState } from 'react'

const CHAVE_ARMAZENAMENTO = 'gerenciadortarefa:tema'

function temaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE_ARMAZENAMENTO)
    if (salvo === 'claro' || salvo === 'escuro') return salvo
  } catch {
    // localStorage pode estar bloqueado (ex.: modo privado); usa a preferência do sistema
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
}

export function useTema() {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    try {
      localStorage.setItem(CHAVE_ARMAZENAMENTO, tema)
    } catch {
      // Sem armazenamento, o tema vale só para esta visita
    }
  }, [tema])

  function alternarTema() {
    setTema((atual) => (atual === 'escuro' ? 'claro' : 'escuro'))
  }

  return { tema, alternarTema }
}
