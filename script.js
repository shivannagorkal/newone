import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

//  Your Firebase Config
const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "e-waste-8e2ae",
  storageBucket: "YOUR_FIREBASE_CONFIG_HERE",
  messagingSenderId: "YOUR_FIREBASE_CONFIG_HERE",
  appId: "YOUR_FIREBASE_CONFIG_HERE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// DOM Elements
const authContainer = document.getElementById("auth-container");
const mainApp = document.getElementById("main-app");
const toggleAuth = document.getElementById("toggle-auth");
const authBtn = document.getElementById("auth-btn");
const authTitle = document.getElementById("auth-title");
const googleBtn = document.getElementById("google-btn");
const logoutBtn = document.getElementById("logout-btn");

let isLogin = false;

// Switch between login/signup
toggleAuth.addEventListener("click", () => {
  isLogin = !isLogin;
  authTitle.textContent = isLogin ? "Login" : "Sign Up";
  authBtn.textContent = isLogin ? "Login" : "Sign Up";
  toggleAuth.textContent = isLogin ? "Sign up" : "Login";
  toggleAuth.previousSibling.textContent = isLogin
    ? "Don’t have an account? "
    : "Already have an account? ";
});

// Email/Password Auth
authBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  try {
    if (isLogin) {
      await signInWithEmailAndPassword(auth, email, password);
    } else {
      await createUserWithEmailAndPassword(auth, email, password);
    }
  } catch (error) {
    alert(error.message);
  }
});

// Google Sign-in
googleBtn.addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    alert(error.message);
  }
});

// Logout
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
});

// Auth State Listener
onAuthStateChanged(auth, (user) => {
  if (user) {
    // Logged in
    authContainer.style.display = "none";
    mainApp.classList.remove("hidden");
  } else {
    // Logged out
    authContainer.style.display = "flex";
    mainApp.classList.add("hidden");
  }
});

