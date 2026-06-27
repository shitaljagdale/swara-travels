import { createContext, useContext, useState } from "react";
import api from "../api/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("swara_user");
    return stored ? JSON.parse(stored) : null;
  });

  async function login(username, password) {
    const creds = btoa(`${username}:${password}`);
    localStorage.setItem("swara_creds", creds);
    try {
      const res = await api.get("/auth/me");
      localStorage.setItem("swara_user", JSON.stringify(res.data));
      setUser(res.data);
      return res.data;
    } catch (err) {
      localStorage.removeItem("swara_creds");
      throw err;
    }
  }

  async function register(username, password, fullName) {
    await api.post("/auth/register", { username, password, fullName });
    return login(username, password);
  }

  function logout() {
    localStorage.removeItem("swara_creds");
    localStorage.removeItem("swara_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
