
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyDN0Pu5MIqzyZlpbmi_Od-0nXoDxfAQChY",
  authDomain: "control-de-etiquetas-bic.firebaseapp.com",
  projectId: "control-de-etiquetas-bic",
  storageBucket: "control-de-etiquetas-bic.firebasestorage.app",
  messagingSenderId: "116930722673",
  appId: "1:116930722673:web:354a8b3f92c1565e1b54d0"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
