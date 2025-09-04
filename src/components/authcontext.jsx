import React, { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

// Create context
export const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [role, setRole] = useState(localStorage.getItem("role") || null);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const [userId, setUserId] = useState(localStorage.getItem("user_id") || null);

  // Decode role & id when token changes
  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        console.log("Decoded JWT:", decoded);

        setRole(decoded.role || null);
        setUser(decoded);
        setUserId(decoded.id || null);

        localStorage.setItem("token", token);
        localStorage.setItem("role", decoded.role || "");
        localStorage.setItem("user", JSON.stringify(decoded));
        localStorage.setItem("user_id", decoded.id || "");
      } catch (err) {
        console.error("Invalid token:", err);
        setRole(null);
        setUser(null);
        setUserId(null);
        localStorage.clear();
      }
    } else {
      setRole(null);
      setUser(null);
      setUserId(null);
      localStorage.clear();
    }
  }, [token]);

  // ✅ login function
  const login = (newToken) => {
    setToken(newToken); // everything else auto handled in useEffect
  };

  const logout = () => {
    setToken(null);
    setRole(null);
    setUser(null);
    setUserId(null);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ token, role, user, userId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
