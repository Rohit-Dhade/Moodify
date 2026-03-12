import { createContext } from "react";
import { useState , useEffect } from "react";
import {getme} from './services/auth.api'

export const AuthContext = createContext();

export const AuthProvider = ({children})=>{
    const [loading, setLoading] = useState(true);
    const [user, setuser] = useState(null);

    useEffect(() => {
    const checkAuth = async () => {
      try {
        const data = await getme();
        setuser(data);
      } catch {
        setuser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

    return (
        <AuthContext.Provider value={{loading , setLoading , user , setuser}}>
            {children}
        </AuthContext.Provider>
    )
}