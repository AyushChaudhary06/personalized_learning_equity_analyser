import { createContext, useContext, useEffect, useState } from "react";

import api from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const rawUser = localStorage.getItem("plea_user");
    if (rawUser) {
      setUser(JSON.parse(rawUser));
    }
    setLoading(false);
  }, []);

  const persistSession = (payload) => {
    localStorage.setItem("plea_token", payload.access_token);
    localStorage.setItem("plea_user", JSON.stringify(payload.user));
    setUser(payload.user);
  };

  const login = async (values) => {
    const { data } = await api.post("/auth/login", values);
    persistSession(data);
    return data.user;
  };

  const register = async (values) => {
    const { data } = await api.post("/auth/signup", values);
    persistSession(data);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("plea_token");
    localStorage.removeItem("plea_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
