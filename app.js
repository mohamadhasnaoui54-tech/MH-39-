import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCpS0JYZlU9DoKAhvKeKy3lHIqf8quIVPI",
  authDomain: "mh-39-6ead3.firebaseapp.com",
  projectId: "mh-39-6ead3",
  storageBucket: "mh-39-6ead3.firebasestorage.app",
  messagingSenderId: "1090054401421",
  appId: "1:1090054401421:web:44bb63193011a82d4521c4",
  measurementId: "G-VZQ6JQDES1"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

window.signup = async () => {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  try { await createUserWithEmailAndPassword(auth, email, pass); document.getElementById("authMsg").textContent = "تم إنشاء الحساب!"; }
  catch (e) { document.getElementById("authMsg").textContent = "خطأ: " + e.message; }
};

window.login = async () => {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  try { await signInWithEmailAndPassword(auth, email, pass); document.getElementById("authMsg").textContent = "تم تسجيل الدخول!"; }
  catch (e) { document.getElementById("authMsg").textContent = "خطأ: " + e.message; }
};

window.logout = async () => { await signOut(auth); };

window.addComment = async () => {
  const box = document.getElementById("commentBox");
  const text = box.value.trim();
  if (!text) return;
  await addDoc(collection(db, "comments"), {
    text: text,
    email: auth.currentUser ? auth.currentUser.email : "زائر",
    createdAt: serverTimestamp()
  });
  box.value = "";
  loadComments();
};

async function loadComments() {
  const list = document.getElementById("commentsList");
  list.innerHTML = "جاري التحميل...";
  const snap = await getDocs(query(collection(db, "comments"), orderBy("createdAt")));
  list.innerHTML = "";
  snap.forEach(doc => {
    const d = doc.data();
    const p = document.createElement("p");
    p.textContent = "• " + d.text + " — " + d.email;
    list.appendChild(p);
  });
}

onAuthStateChanged(auth, (user) => {
  const status = document.getElementById("userStatus");
  if (status) status.textContent = user ? "مسجل الدخول: " + user.email : "أنت غير مسجل الدخول";
  loadComments();
});
