import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Configuración pública de la aplicación web académica.
// No contiene credenciales privadas. El acceso se controla con firestore.rules.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyCgGtHIm74peeng-OKsmBBX5yejIIIcIKY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'biblioteca-sanchezuribe.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'biblioteca-sanchezuribe',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'biblioteca-sanchezuribe.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '478703373624',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:478703373624:web:a036f381bef29a83a385cd',
}

export const db = getFirestore(initializeApp(firebaseConfig))
