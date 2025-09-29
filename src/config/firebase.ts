import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBhDB6ke_HoLEwaMKvl5LkczAuRvyG0iJU",
  authDomain: "cattle-shop.firebaseapp.com",
  databaseURL: "https://cattle-shop-default-rtdb.firebaseio.com",
  projectId: "cattle-shop",
  storageBucket: "cattle-shop.firebasestorage.app",
  messagingSenderId: "782219370501",
  appId: "1:782219370501:web:26650475ba46796d14bc6c",
  measurementId: "G-G4JDL1XGQ9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;