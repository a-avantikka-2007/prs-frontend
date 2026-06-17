"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = window.localStorage.getItem("privacy_scanner_token");
    const storedUser = window.localStorage.getItem("privacy_scanner_user");

    if (storedToken) {
      setToken(storedToken);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      api
        .get("/auth/me")
        .then((response) => {
          setUser(response.data.user);
          window.localStorage.setItem("privacy_scanner_user", JSON.stringify(response.data.user));
        })
        .catch(() => {
          window.localStorage.removeItem("privacy_scanner_token");
          window.localStorage.removeItem("privacy_scanner_user");
          setToken(null);
          setUser(null);
        })
        .finally(() => setLoading(false));
      return;
    }

    setLoading(false);
  }, []);

  async function login(email, password) {
    const response = await api.post("/auth/login", { email, password });
    setToken(response.data.token);
    setUser(response.data.user);
    window.localStorage.setItem("privacy_scanner_token", response.data.token);
    window.localStorage.setItem("privacy_scanner_user", JSON.stringify(response.data.user));
    router.push("/dashboard");
  }

  async function register(name, email, password) {
    const response = await api.post("/auth/register", { name, email, password });
    setToken(response.data.token);
    setUser(response.data.user);
    window.localStorage.setItem("privacy_scanner_token", response.data.token);
    window.localStorage.setItem("privacy_scanner_user", JSON.stringify(response.data.user));
    router.push("/dashboard");
  }

  function logout() {
    setToken(null);
    setUser(null);
    window.localStorage.removeItem("privacy_scanner_token");
    window.localStorage.removeItem("privacy_scanner_user");
    router.push("/login");
  }

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
