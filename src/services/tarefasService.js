import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../firebase'

// Cada usuário tem sua própria subcoleção: usuarios/{uid}/tarefas
function colecaoTarefas(uid) {
  return collection(db, 'usuarios', uid, 'tarefas')
}

function documentoTarefa(uid, id) {
  return doc(db, 'usuarios', uid, 'tarefas', id)
}

export function observarTarefas(uid, aoReceber, aoFalhar) {
  return onSnapshot(
    colecaoTarefas(uid),
    (snapshot) => {
      aoReceber(snapshot.docs.map((documento) => ({ id: documento.id, ...documento.data() })))
    },
    aoFalhar
  )
}

export function criarTarefa(uid, { texto, prioridade }) {
  return addDoc(colecaoTarefas(uid), {
    texto,
    prioridade,
    concluida: false,
    criadaEm: serverTimestamp(),
  })
}

export function atualizarTarefa(uid, id, dados) {
  return updateDoc(documentoTarefa(uid, id), dados)
}

export function excluirTarefa(uid, id) {
  return deleteDoc(documentoTarefa(uid, id))
}
