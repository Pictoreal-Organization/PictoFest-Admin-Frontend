"use client";

import { createContext, useState, useEffect, useContext } from "react";
import {
  readStoredAuth,
  writeStoredAuth,
  clearStoredAuth,
} from "@/app/authStorage";

const AuthContext = createContext(null);
const { Provider } = AuthContext;

const emptyAuth = { token: "", admin: {} };

const useAuth = () => {
  const auth = useContext(AuthContext);
  return auth;
};

const AuthProvider = ({ children }) => {
  const [adminAuthState, setAdminAuthState] = useState(emptyAuth);
  // False until the stored session has been read.
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setAdminAuthState(readStoredAuth());
    setIsReady(true);
  }, []);

  const setAdminAuthInfo = ({ token, admin }) => {
    writeStoredAuth({ token, admin });
    setAdminAuthState({ token, admin });
  };

  const clearAdminAuth = () => {
    clearStoredAuth();
    setAdminAuthState(emptyAuth);
  };

  const isAdminAuthenticated = () => {
    return !!adminAuthState.token;
  };

  return (
    <Provider
      value={{
        adminAuthState,
        isReady,
        setAdminAuthInfo,
        clearAdminAuth,
        isAdminAuthenticated,
      }}
    >
      {children}
    </Provider>
  );
};

export { AuthProvider, useAuth };
