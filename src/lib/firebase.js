import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyBfRNkpHwfcM9S1VXCsaoGaJ0wgUnvf1QQ",
    authDomain: "myscweb-a2bdd.firebaseapp.com",
    projectId: "myscweb-a2bdd",
    storageBucket: "myscweb-a2bdd.firebasestorage.app",
    messagingSenderId: "550021768279",
    appId: "1:550021768279:web:2758a78e6b38e2bc1def12",
    measurementId: "G-H0BJ5C36T8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

// Initialize Cloud Storage and get a reference to the service
const storage = getStorage(app);

// Initialize Analytics (only if supported in the environment)
let analytics = null;
isSupported().then(supported => {
    if (supported) {
        analytics = getAnalytics(app);
    }
});

export { app, db, storage, analytics };
