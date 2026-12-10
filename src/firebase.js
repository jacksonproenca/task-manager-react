import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// As credenciais ficam no arquivo .env (veja .env.example).
// O Vite só expõe para o navegador variáveis que começam com VITE_.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// Sem as variáveis (ex.: esquecidas no painel da Vercel), o Firebase quebraria
// a página inteira. Nesse caso o App mostra uma tela explicando o problema.
export const firebaseConfigurado = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)

const app = firebaseConfigurado ? initializeApp(firebaseConfig) : null

export const auth = app ? getAuth(app) : null
export const db = app ? getFirestore(app) : null
