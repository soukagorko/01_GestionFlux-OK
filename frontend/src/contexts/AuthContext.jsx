import React, { createContext, useEffect, useRef, useState } from "react";
import axios from "../api/axios";

export const AuthContext = createContext({
  user: null,
  token: null,
  login: async () => {},
  logout: () => {},
  register: async () => {},
  extendSession: () => {},
});

const INACTIVITY_TIME_MS = 5 * 60 * 1000; // 5 minutes

export const AuthProvider = ({ children }) => {
  const initial = (() => {
    try {
      const raw = sessionStorage.getItem("auth");
      if (!raw) return { user: null, token: null };
      return JSON.parse(raw);
    } catch {
      return { user: null, token: null };
    }
  })();

  const [user, setUser] = useState(initial.user);
  const [token, setToken] = useState(initial.token);

  const logoutTimerRef = useRef(null);
  const lastActivityRef = useRef(Date.now());
  const isTabVisibleRef = useRef(true);

  function persistAuth(u, t) {
    setUser(u || null);
    setToken(t || null);
    if (u && t) {
      sessionStorage.setItem("auth", JSON.stringify({ user: u, token: t }));
    } else {
      sessionStorage.removeItem("auth");
    }
  }

  const login = async ({ username, password }) => {
  const resp = await axios.post("/auth/login", { username, password });

    const {
      id,
      username: backendUsername,
      prenom,
      nom,
      role,
      token,
      forcePasswordChange
    } = resp.data;

    // Stockage du token pour axios interceptor
    sessionStorage.setItem("accessToken", token);

    // Persistance utilisateur complète
    persistAuth(
      {
        id,
        username: backendUsername,
        prenom,
        nom,
        role,
        forcePasswordChange
      },
      token
    );

    resetInactivityTimer();

    return { role, forcePasswordChange };
  };

  const register = async (payload) => {
    return axios.post("/auth/register", payload);
  };

  const logout = async () => {
    const refreshToken = sessionStorage.getItem("refreshToken");
    try {
      if (refreshToken) {
        await axios.post("/auth/logout", { refreshToken });
      }
    } catch (e) {
      // ignore backend errors on logout
    }
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    sessionStorage.removeItem("auth");
    setUser(null);
    setToken(null);
    clearInactivityTimer();
    window.location.href = "/login";
  };

  function clearInactivityTimer() {
    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
      logoutTimerRef.current = null;
    }
  }

  function handleInactivityLogout() {
    if (user) {
      logout();
    }
  }

  function scheduleLogout() {
    clearInactivityTimer();
    if (!user) return;
    const elapsed = Date.now() - (lastActivityRef.current || Date.now());
    const remaining = Math.max(0, INACTIVITY_TIME_MS - elapsed);

    if (!isTabVisibleRef.current) return;

    logoutTimerRef.current = setTimeout(() => {
      handleInactivityLogout();
    }, remaining);
  }

  function resetInactivityTimer() {
    lastActivityRef.current = Date.now();
    scheduleLogout();
  }

  function extendSession() {
    resetInactivityTimer();
  }

  useEffect(() => {
    if (!user) {
      clearInactivityTimer();
      return;
    }

    const activityHandler = () => {
      resetInactivityTimer();
    };

    const visibilityHandler = () => {
      isTabVisibleRef.current = document.visibilityState === "visible";
      if (isTabVisibleRef.current) {
        scheduleLogout();
      } else {
        clearInactivityTimer();
      }
    };

    const events = ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "click"];
    events.forEach((ev) => window.addEventListener(ev, activityHandler));
    document.addEventListener("visibilitychange", visibilityHandler);
    resetInactivityTimer();

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, activityHandler));
      document.removeEventListener("visibilitychange", visibilityHandler);
      clearInactivityTimer();
    };
  }, [user]);

  useEffect(() => {
    if (user) {
      const last = parseInt(sessionStorage.getItem("lastActivityAt") || "0", 10);
      if (last) lastActivityRef.current = last;
      resetInactivityTimer();
    } else {
      clearInactivityTimer();
    }

    const persistInterval = setInterval(() => {
      try {
        sessionStorage.setItem("lastActivityAt", `${lastActivityRef.current || Date.now()}`);
      } catch (e) {}
    }, 5000);

    return () => {
      clearInterval(persistInterval);
    };
  }, []);

  const value = {
    user,
    token,
    login,
    logout,
    register,
    extendSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
