// Shared connection to the free Firebase Realtime Database that relays captions
// from the booth laptop to listeners' phones.
// These settings are public identifiers, not secrets: the database rules decide who may write.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import {
  getDatabase, ref, set, push, remove, onValue, onChildAdded, query, limitToLast, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

const app = initializeApp({
  apiKey: "AIzaSyBgbFIkvkJrau-Cdwxtny1Hg4odsv41LIM",
  authDomain: "church-translation-87180.firebaseapp.com",
  databaseURL: "https://church-translation-87180-default-rtdb.firebaseio.com",
  projectId: "church-translation-87180",
  storageBucket: "church-translation-87180.firebasestorage.app",
  messagingSenderId: "277931891857",
  appId: "1:277931891857:web:171999a87ad937ec3cf330",
});
export const db = getDatabase(app);
export const auth = getAuth(app);
export { ref, set, push, remove, onValue, onChildAdded, query, limitToLast, serverTimestamp, signInAnonymously, onAuthStateChanged };
