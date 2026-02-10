// context/AuthContext.jsx
"use client";
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Dummy users for all 7 roles
const dummyUsers = [
  {
    email: "alumni@example.com",
    password: "Password@123",
    role: "alumni",
  },
  {
    email: "donor@example.com",
    password: "Password@123",
    role: "donor",
  },
  {
    email: "donoralumni@example.com",
    password: "Password@123",
    role: "donoralumni",
  },
  {
    email: "faculty@example.com",
    password: "Password@123",
    role: "faculty",
  },
  {
    email: "evaluation@example.com",
    password: "Password@123",
    role: "evaluation",
  },
  {
    email: "moderator@example.com",
    password: "Password@123",
    role: "moderator",
  },
  {
    email: "usdms@example.com",
    password: "Password@123",
    role: "usdms",
  },
  {
    email: "superadmin@example.com",
    password: "Password@123",
    role: "superadmin",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on app load
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = dummyUsers.find(
          (u) => u.email === email && u.password === password
        );

        if (user) {
          const userData = { ...user };
          delete userData.password; // Don't store password

          setUser(userData);
          localStorage.setItem("user", JSON.stringify(userData));
          resolve({ success: true, user: userData });
        } else {
          resolve({ success: false, error: "Invalid email or password" });
        }
      }, 1000); // Simulate API delay
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
