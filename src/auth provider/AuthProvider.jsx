import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase.init';
import { GoogleAuthProvider } from "firebase/auth";



export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState('');
    const [observerLoading, setObserverLoading] = useState(false);
    const [loading , setLoading] = useState(false);

    // sign in with google
    const provider = new GoogleAuthProvider();
    const SignInGoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, provider)
    }

    // sign up function
    const SignUp = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // log in function
    const LogIn = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    // auth state observer
    useEffect(() => {
        setObserverLoading(true)
        const unSubscribe = onAuthStateChanged(auth, (credentialUser) => {
            setUser(credentialUser);
            setObserverLoading(false)
        });

        return () => {
            unSubscribe();
        };
    }, []);


    // update users profile
    const UpdateUserInfo = (info) => {
        return updateProfile(auth.currentUser, info)
    }

    // signout
    const signOutuser = () => {
        setLoading(true)
        return signOut(auth)
    }



    const userInfo = {
        SignUp,
        LogIn,
        user,
        SignInGoogle,
        observerLoading,
        UpdateUserInfo,
        loading,
        setLoading,
        signOutuser,
    }

    return (
        <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
    );
};

export default AuthProvider;