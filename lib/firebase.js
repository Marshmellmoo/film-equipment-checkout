import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyA_9KTeqYr_8Zy1ncvRidy3CnvxLwWFjXM",
  authDomain: "film-equipment-checkout.firebaseapp.com",
  projectId: "film-equipment-checkout",
  storageBucket: "film-equipment-checkout.firebasestorage.app",
  messagingSenderId: "263756809938",
  appId: "1:263756809938:web:213318e93ad0715c978f0b",
  measurementId: "G-JR3S35KXEN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;