import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // ✅ import auth
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDddkwEnh4YPSZn4HXpk9c_KgeOqYV3slo",
  authDomain: "smiles-2e7f2.firebaseapp.com",
  projectId: "smiles-2e7f2",
  storageBucket: "smiles-2e7f2.firebasestorage.app",
  messagingSenderId: "709499509335",
  appId: "1:709499509335:web:cba21ca7872ea68d6ca112",
  measurementId: "G-5XWTHKZ65F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize both Firestore and Auth
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
export { db, auth, storage };


