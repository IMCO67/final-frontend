
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyDRcTSBDW-AfB_3iEuBhWR55pcWF4zyQAI",
  authDomain: "sistema-bic-fcb34.firebaseapp.com",
  projectId: "sistema-bic-fcb34",
  storageBucket: "sistema-bic-fcb34.firebasestorage.app",
  messagingSenderId: "855424988330",
  appId: "1:855424988330:web:f9420aecc0367fe7018cd3"
};

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
