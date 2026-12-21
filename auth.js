import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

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

const $ = id => document.getElementById(id);
let mode = "login";

function show(text) { $("msg").textContent = text; }

function friendly(err) {
  const c = err.code || "";
  if (c.includes("email-already-in-use")) return "هذا البريد مسجّل من قبل، جرّبي تسجيل الدخول.";
  if (c.includes("weak-password")) return "كلمة المرور قصيرة، استخدمي 6 أحرف أو أكثر.";
  if (c.includes("invalid-email")) return "البريد الإلكتروني غير صحيح.";
  if (c.includes("invalid-credential") || c.includes("wrong-password") || c.includes("user-not-found")) return "البريد أو كلمة المرور غير صحيحة.";
  if (c.includes("unauthorized-domain")) return "هذا النطاق غير مسموح به.";
  return "حدث خطأ، حاولي مرة أخرى.";
}

function setMode(m) {
  mode = m;
  $("authTitle").textContent = m === "login" ? "تسجيل الدخول" : "إنشاء حساب";
  $("name").hidden = m === "login";
  $("loginBtn").textContent = m === "login" ? "تسجيل الدخول" : "إنشاء الحساب";
  $("registerBtn").textContent = m === "login" ? "ليس لديكِ حساب؟ أنشئي حساباً" : "لديكِ حساب؟ سجّلي الدخول";
  show("");
}

$("openAuth").addEventListener("click", () => { setMode("login"); $("authModal").hidden = false; });
$("closeAuth").addEventListener("click", () => { $("authModal").hidden = true; });
$("authModal").addEventListener("click", e => { if (e.target.id === "authModal") $("authModal").hidden = true; });
$("registerBtn").addEventListener("click", () => setMode(mode === "login" ? "register" : "login"));

$("loginBtn").addEventListener("click", async () => {
  const email = $("email").value.trim();
  const pass = $("password").value;
  try {
    if (mode === "login") {
      await signInWithEmailAndPassword(auth, email, pass);
    } else {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      const name = $("name").value.trim();
      if (name) await updateProfile(cred.user, { displayName: name });
    }
    $("authModal").hidden = true;
  } catch (e) {
    show(friendly(e));
  }
});

$("logoutBtn").addEventListener("click", () => signOut(auth));

onAuthStateChanged(auth, user => {
  $("openAuth").hidden = !!user;
  $("userChip").hidden = !user;
  if (user) {
    const name = user.displayName || user.email.split("@")[0];
    $("userName").textContent = name;
    const av = $("avatar");
    if (user.photoURL) {
      av.innerHTML = `<img src="${user.photoURL}" alt="" style="width:100%;height:100%;object-fit:cover">`;
    } else {
      av.textContent = name.charAt(0).toUpperCase();
    }
  }
});