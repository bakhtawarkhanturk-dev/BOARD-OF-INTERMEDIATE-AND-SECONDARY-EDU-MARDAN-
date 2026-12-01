import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase web configuration for the BISE Mardan project.
const firebaseConfig = {
  apiKey: "AIzaSyB321R3SU6PfSVWPnCkG3oy4V58LoO4D9w",
  authDomain: "bise-mardan.firebaseapp.com",
  projectId: "bise-mardan",
  storageBucket: "bise-mardan.firebasestorage.app",
  messagingSenderId: "559056654402",
  appId: "1:559056654402:web:d8b0d8cbb5deac598a9ddb",
  measurementId: "G-EG3C9SQDYV"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
export const storage = getStorage(firebaseApp);

// Analytics is optional and is only initialized where supported.
export const analyticsReady = isSupported()
  .then((supported) => supported ? getAnalytics(firebaseApp) : null)
  .catch(() => null);
