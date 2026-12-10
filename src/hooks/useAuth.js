import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { auth } from '../firebase'

export function useAuth() {
  const [usuario, setUsuario] = useState(null)
  const [carregando, setCarregando] = useState(Boolean(auth))

  useEffect(() => {
    if (!auth) return undefined

    const cancelarInscricao = onAuthStateChanged(auth, (usuarioAtual) => {
      setUsuario(usuarioAtual)
      setCarregando(false)
    })

    return cancelarInscricao
  }, [])

  return { usuario, carregando }
}
