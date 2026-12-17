import { createContext, useContext, useEffect, useState } from "react";
import {
  loginRequest,
  registerRequest,
  logoutRequest,
  meRequest,
} from "../api/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await meRequest(token)
        if (!res.ok) throw new Error("Not authenticated");
        const data = await res.json();
        setUser(data.user);
        setToken(token);
      } catch (err) {
        console.error(err);
        localStorage.removeItem("token");
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [token]);

  const login = async (email, password) => {
    const data = await loginRequest(email, password);
    setUser(data.user);
    setToken(data.token);
    return data;
  };

  const register = async (fullName, email, password, city, skills) => {
    const data = await registerRequest(fullName, email, password, city, skills);
    setUser(data.user);
    setToken(data.token);
    return data;
  };

  const logout = async () => {
    try {
      if (token) {
        await logoutRequest(token);
      }
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
      setToken(null);
    }
  };

  const refreshUser = async () => {
    const activeToken = localStorage.getItem("token");
    if (!activeToken) return;
    try {
      const res = await meRequest(activeToken);
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      }
    } catch (err) {
      console.error("Failed to refresh user:", err);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, token, role: user?.role, login, register, logout, refreshUser, loading }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
