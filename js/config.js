// Importações do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDbwDR6LoWCUpcTDlo5MJ0t8fFD5aKibVY",
  authDomain: "crud-f4ed8.firebaseapp.com",
  databaseURL: "https://crud-f4ed8-default-rtdb.firebaseio.com",
  projectId: "crud-f4ed8",
  storageBucket: "crud-f4ed8.firebasestorage.app",
  messagingSenderId: "569690043681",
  appId: "1:569690043681:web:60e9c5441dff157ed17a60"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Exporta banco
export { db };