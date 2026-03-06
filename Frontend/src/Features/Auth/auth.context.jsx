import { createContext } from "react";
import { useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({children})=>{
    const [loading, setLoading] = useState(true);
    const [user, setuser] = useState(null);

    return (
        <AuthContext.Provider value={{loading , setLoading , user , setuser}}>
            {children}
        </AuthContext.Provider>
    )
}