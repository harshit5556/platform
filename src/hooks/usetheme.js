// hooks/useTheme.js

import { useEffect, useState } from "react";

const useTheme = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);

    const theme = darkMode ? "dark" : "light";
    localStorage.setItem("theme", theme);
  }, [darkMode]);

  return { darkMode, setDarkMode };
};

export default useTheme;