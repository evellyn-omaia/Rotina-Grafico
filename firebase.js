import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import {
  getDatabase
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-database.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

// 🔥 SUA CONFIG REAL AQUI
const firebaseConfig = {
  apiKey: "AIzaSyBO45IOZGZkW38Zm_uEFdaGPVVk-ugEvlU",
  authDomain: "grafico-rotina.firebaseapp.com",
  databaseURL: "https://grafico-rotina-default-rtdb.firebaseio.com",
  projectId: "grafico-rotina",
  storageBucket: "grafico-rotina.firebasestorage.app",
  messagingSenderId: "782905979547",
  appId: "1:782905979547:web:b305d98bfc15bd7356cc3e"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);

// ---------------- LOGIN ESTÁVEL ----------------
export function loginAdmin() {
  const provider = new GoogleAuthProvider();
  return signInWithRedirect(auth, provider);
}

// ---------------- OBSERVAR AUTH ----------------
export function observarAuth(cb) {
  onAuthStateChanged(auth, cb);
}

// ---------------- RESULTADO DO LOGIN ----------------
export function pegarLoginRedirect() {
  return getRedirectResult(auth);
}