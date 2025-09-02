import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";



const firebaseConfig = {
  apiKey: "AIzaSyCj895N3DthfMRyvxEyWupskSh9BNyKiXM",
  authDomain: "netflix-clone-13129.firebaseapp.com",
  projectId: "netflix-clone-13129",
  storageBucket: "netflix-clone-13129.firebasestorage.app",
  messagingSenderId: "256467779043",
  appId: "1:256467779043:web:b1e99c60b3379852b374d6",
  measurementId: "G-6BXJ04BX97"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) =>{
    try{
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, 'user'), {
            uid: user.uid,
            name,
            authProvider: 'local',
            email,
        });

    } catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));

    }
}

const login = async (email, password) =>{
    try{
        await signInWithEmailAndPassword(auth, email, password);
    } catch(error){
        console.log(error);
         toast.error(error.code.split('/')[1].split('-').join(" "));

    }
}

const logout = ()=>{
    signOut(auth);
}

export{auth, db, login, signup, logout};
