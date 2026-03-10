import { initializeApp } from "firebase/app";
import {
   getAuth,
   signInAnonymously,
   onAuthStateChanged,
   signInWithCustomToken,
} from "firebase/auth";

import {
   getFirestore,
   collection,
   addDoc,
   onSnapshot,
} from "firebase/firestore";

const firebaseConfig = JSON.parse(__firebase_config);
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, app };
