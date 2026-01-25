// Firebase SDK ইম্পোর্ট করা
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
// নতুন লাইন: Authentication ইম্পোর্ট
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCFBQi00uDDgXyIwXOQDeQWXQYLCsPzcFc", // আপনার আসল কোড এখানে ঠিক আছে
  authDomain: "cinemart-bd.firebaseapp.com",
  projectId: "cinemart-bd",
  storageBucket: "cinemart-bd.firebasestorage.app",
  messagingSenderId: "863893846699",
  appId: "1:863893846699:web:c54d9a2fc3a6b1b1ee55ee",
  measurementId: "G-GKN96T6179"
};

// অ্যাপ এবং ডাটাবেস চালু করা
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app); // অথেন্টিকেশন চালু হলো
const provider = new GoogleAuthProvider(); // গুগল প্রোভাইডার

// ফাংশনগুলো এক্সপোর্ট করা যাতে অন্য ফাইলে ব্যবহার করা যায়
export { db, collection, addDoc, getDocs, auth, provider, signInWithPopup, signOut, onAuthStateChanged };