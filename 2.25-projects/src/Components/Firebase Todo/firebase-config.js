// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDV_f8cQ7pN5KOyShz5r_X2rFEi1Vo-0lQ",
  authDomain: "fir-todo-app-536d0.firebaseapp.com",
  projectId: "fir-todo-app-536d0",
  storageBucket: "fir-todo-app-536d0.firebasestorage.app",
  messagingSenderId: "72883976519",
  appId: "1:72883976519:web:aba0f0964729519d8db462",
  measurementId: "G-ZB3XGCBL85",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const firebaseDB = getAnalytics(app);

export default firebaseDB;
