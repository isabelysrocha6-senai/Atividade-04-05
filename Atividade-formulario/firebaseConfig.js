import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAlEe0BPMN7Me3whQIlHRR2NR5-492y4Ew",
  authDomain: "formulario-senai-40cd5.firebaseapp.com",
  projectId: "formulario-senai-40cd5",
  storageBucket: "formulario-senai-40cd5.firebasestorage.app",
  messagingSenderId: "448158091740",
  appId: "1:448158091740:web:48737d1501d8d4de962719"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
export { database };