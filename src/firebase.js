// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ,
  authDomain: "juza-foods.firebaseapp.com",
  projectId: "juza-foods",
  storageBucket: "juza-foods.appspot.com",
  messagingSenderId: "156384970810",
  appId: "1:156384970810:web:c2573a67985a4f5fe7cd03",
  measurementId: "G-XP1XTR9QRK"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);