import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyBxOzehz5SI43f8KoR0k33WLr383Q-d1_c",
  authDomain: "club-ecommerce-e3e78.firebaseapp.com",
  projectId: "club-ecommerce-e3e78",
  storageBucket: "club-ecommerce-e3e78.firebasestorage.app",
  messagingSenderId: "882604888616",
  appId: "1:882604888616:web:b774c6d9890f4b50949b1d"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()