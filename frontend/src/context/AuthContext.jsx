import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("agrilink_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("agrilink_user");
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  const saveAuth = (data) => {
    localStorage.setItem("agrilink_token", data.token);
    localStorage.setItem("agrilink_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const register = async (userData) => {
    setLoading(true);

    try {
      const response = await api.post("/auth/register", userData);
      saveAuth(response.data);
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    setLoading(true);

    try {
      const response = await api.post("/auth/login", credentials);
      saveAuth(response.data);
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("agrilink_token");
    localStorage.removeItem("agrilink_user");
    setUser(null);
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};