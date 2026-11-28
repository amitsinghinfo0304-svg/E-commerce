import { createContext, useContext, useState } from "react";
import { apiLogin } from "../api";

const AuthContext = createContext(null);

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read("session", null));

  const startSession = (u) => {
    localStorage.setItem("session", JSON.stringify(u));
    setUser(u);
  };

  // Demo signup: users are saved in the browser (localStorage). No real backend.
  const signup = ({ name, email, password }) => {
    const users = read("users", []);
    const mail = email.trim().toLowerCase();
    if (users.some((u) => u.email === mail)) {
      throw new Error("An account with this email already exists.");
    }
    users.push({ name: name.trim(), email: mail, password });
    localStorage.setItem("users", JSON.stringify(users));
    startSession({ name: name.trim(), email: mail });
  };

  // Tries accounts created via signup first, then the DummyJSON demo users.
  const login = async ({ identifier, password }) => {
    const id = identifier.trim().toLowerCase();
    const local = read("users", []).find((u) => u.email === id && u.password === password);
    if (local) return startSession({ name: local.name, email: local.email });

    const data = await apiLogin(identifier.trim(), password);
    startSession({ name: data.firstName || data.username, email: data.email || data.username });
  };

  const logout = () => {
    localStorage.removeItem("session");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
