import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyALUSU3efTSch4Nx3J9NDe9DoAPvRrWTfQ",
  authDomain: "thinkstudio-amp.firebaseapp.com",
  projectId: "thinkstudio-amp",
  storageBucket: "thinkstudio-amp.firebasestorage.app",
  messagingSenderId: "220841746464",
  appId: "1:220841746464:web:e203e285addcdcdad41c45",
  measurementId: "G-QNZFRG3GZV",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;