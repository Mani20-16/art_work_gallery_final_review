import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("vag_user")) || null;
    } catch {
      return null;
    }
  });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("vag_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("vag_dark", JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <AppContext.Provider value={{ user, setUser, darkMode, setDarkMode }}>
      {children}
    </AppContext.Provider>
  );
};
