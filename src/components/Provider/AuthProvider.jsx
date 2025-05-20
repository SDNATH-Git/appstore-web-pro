// import React, { createContext, useEffect, useState } from 'react';
// import app from '../../Firebase/firebase.config';
// import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged, signOut, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
// export const AuthContext = createContext();

// const auth = getAuth(app);

// const AuthProvider = ({ children }) => {
//     const [user, setUser] = useState(null);
//     const [loading, setLoading] = useState(true);

//     // console.log(user);

//     const createUser = (email, password) => {
//         return createUserWithEmailAndPassword(auth, email, password);
//     }

//     const Login = (email, password) => {
//         return signInWithEmailAndPassword(auth, email, password);
//     }

//     const updateUser = (updatedata) => {
//         return updateProfile(auth.currentUser, updatedata);
//     }

//     useEffect(() => {
//         const Unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//             setUser(currentUser);
//             setLoading(false);
//         })
//         return () => {
//             Unsubscribe();
//         }
//     }, [])

//     const Logout = () => {
//         return signOut(auth);
//     }


//     const AuthData = {
//         user,
//         setUser,
//         createUser,
//         Login,
//         Logout,
//         loading,
//         setLoading,
//         updateUser,
//     }

//     return (
//         <div>
//             <AuthContext value={AuthData}>
//                 {children}
//             </AuthContext>
//         </div>
//     );
// };

// export default AuthProvider;


import React, { createContext, useEffect, useState } from 'react';
import app from '../../Firebase/firebase.config';
import {
    getAuth,
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
    signInWithEmailAndPassword,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";

export const AuthContext = createContext();

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    // const Login = (email, password) => {
    //     setLoading(true);
    //     return signInWithEmailAndPassword(auth, email, password);
    // }

    // const googleLogin = () => {
    //     setLoading(true);
    //     return signInWithPopup(auth, googleProvider);
    // }

    // Email/password login
    const loginUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }

    // Google login
    const googleLogin = () => {
        return signInWithPopup(auth, provider);
    }

    const updateUser = (updatedata) => {
        return updateProfile(auth.currentUser, updatedata);
    }

    const Logout = () => {
        setLoading(true);
        return signOut(auth);
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const AuthData = {
        user,
        setUser,
        createUser,
        loginUser,
        Logout,
        loading,
        setLoading,
        updateUser,
        googleLogin,


    };

    return (
        <AuthContext.Provider value={AuthData}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
