import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCrRuFGTdDdCnWzgIHmo1pNxXtVZcIZ_WM",
  authDomain: "khaferya.firebaseapp.com",
  projectId: "khaferya",
  storageBucket: "khaferya.firebasestorage.app",
  messagingSenderId: "81844491492",
  appId: "1:81844491492:web:396607cb113e785ddf88f1",
  measurementId: "G-NNNDCPRD5N"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
