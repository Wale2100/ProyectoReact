import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC88c_TTAvTvN3smKi65qfp-iHNHlOHa14",
  authDomain: "curso-react-auth-dede7.firebaseapp.com",
  projectId: "curso-react-auth-dede7",
  storageBucket: "curso-react-auth-dede7.firebasestorage.app",
  messagingSenderId: "668129918390",
  appId: "1:668129918390:web:af7919c118810fc8015517"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
