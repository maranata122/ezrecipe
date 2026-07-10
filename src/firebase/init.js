// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyC6X4aZ9S09VVr4aE0gHEAN8b43Su_B_VM',
  authDomain: 'ezrecipe-eb1e9.firebaseapp.com',
  projectId: 'ezrecipe-eb1e9',
  storageBucket: 'ezrecipe-eb1e9.firebasestorage.app',
  messagingSenderId: '775994457476',
  appId: '1:775994457476:web:246e4d4ff27e032ecd71d1',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
