import { useEffect, useState } from 'react'
import { observarTarefas } from '../services/tarefasService'

// Guarda junto com as tarefas o uid a que elas pertencem.
// Assim, ao trocar de usuário, nunca mostramos tarefas da conta anterior
// e não precisamos limpar o estado dentro do useEffect.
const ESTADO_INICIAL = { uid: null, tarefas: [], erro: null }

export function useTarefas(uid) {
  const [estado, setEstado] = useState(ESTADO_INICIAL)

  useEffect(() => {
    if (!uid) return undefined

    return observarTarefas(
      uid,
      (tarefas) => setEstado({ uid, tarefas, erro: null }),
      (erro) => {
        console.error('Erro ao carregar tarefas:', erro)
        setEstado({ uid, tarefas: [], erro: 'Não foi possível carregar suas tarefas.' })
      }
    )
  }, [uid])

  const dadosSaoDoUsuarioAtual = estado.uid === uid

  return {
    tarefas: dadosSaoDoUsuarioAtual ? estado.tarefas : [],
    erro: dadosSaoDoUsuarioAtual ? estado.erro : null,
    carregando: Boolean(uid) && !dadosSaoDoUsuarioAtual,
  }
}
