import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase.init';
import { GoogleAuthProvider } from "firebase/auth";



export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState('')

    // sign in with google
    const provider = new GoogleAuthProvider();
    const SignInGoogle = () => {
        return signInWithPopup(auth , provider)
    }

    // sign up function
    const SignUp = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // log in function
    const LogIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    // auth state observer
    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (credentialUser) => {
            setUser(credentialUser);
        });

        return () => {
            unSubscribe();
        };
    }, []);


    const userInfo = {
        SignUp,
        LogIn,
        user,
        SignInGoogle
    }

    return (
        <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
    );
};

export default AuthProvider;