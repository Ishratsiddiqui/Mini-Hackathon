import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDd-gihy39elWd5g5ROKM0eoHS3DMXLATg",
  authDomain: "students-portal-65359.firebaseapp.com",
  projectId: "students-portal-65359",
  storageBucket: "students-portal-65359.firebasestorage.app",
  messagingSenderId: "807289968750",
  appId: "1:807289968750:web:343bf10dadf11af91d6e7f",
};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const db = getFirestore(app);
