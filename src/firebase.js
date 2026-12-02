
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyC5DiKh2m0ppVwjKmRCnowKTA8kck1_MSU",
  authDomain: "task-manager-1cddb.firebaseapp.com",
  projectId: "task-manager-1cddb",
  storageBucket: "task-manager-1cddb.firebasestorage.app",
  messagingSenderId: "1004225359000",
  appId: "1:1004225359000:web:a20c7d031d7e3ad5fd74ed"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)
