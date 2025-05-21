import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth } from '../firebase/firebase-init';
import { GoogleAuthProvider } from "firebase/auth";

const AuthProvider = ({children}) => {
  const provider = new GoogleAuthProvider();

  const [user, setUser] = useState(null);

  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  const signInUser = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  }

  const googleSignIn = () => {
    return signInWithPopup(auth, provider);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      console.log('User Info in useEffect', currentUser);
      setUser(currentUser)
    })
    return () => {
      unsubscribe();
    }
  }, [user])

  const userInfo = {
    createUser,
    signInUser,
    googleSignIn,
    user,
  };

  return (
    <AuthContext value={userInfo}>
      {children}
    </AuthContext>
  )
};

export default AuthProvider;