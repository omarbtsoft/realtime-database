import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDFi_IQh5BKuowdyFpdvWsmTkAwfef5S3M",
    authDomain: "realtime-database-v1.firebaseapp.com",
    databaseURL: "https://realtime-database-v1-default-rtdb.firebaseio.com",
    projectId: "realtime-database-v1",
    storageBucket: "realtime-database-v1.firebasestorage.app",
    messagingSenderId: "892845242582",
    appId: "1:892845242582:web:8b116c5dfabf620da7f177",
    measurementId: "G-6Z3E1EKFHV"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
