import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    localStorage.getItem("access") ||
    sessionStorage.getItem("access")
  );

  const login = (access, refresh, remember) => {
    if (remember) {
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);
    } else {
      sessionStorage.setItem("access", access);
      sessionStorage.setItem("refresh", refresh);
    }

    setToken(access);
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    sessionStorage.removeItem("access");
    sessionStorage.removeItem("refresh");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);