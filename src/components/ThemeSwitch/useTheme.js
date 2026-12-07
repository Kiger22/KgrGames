import { useEffect, useState } from "react";

export const useTheme = () => {
  // Recupera el tema elegido o usa el claro como valor inicial.
  const [theme, setTheme] = useState(() => {
    return window.localStorage.getItem("theme") === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    // Guarda el tema y lo aplica al documento para que lo usen los estilos.
    window.localStorage.setItem("theme", theme);
    document.body.dataset.theme = theme;
  }, [theme]);

  // Cambia entre el tema claro y el oscuro.
  const toggleTheme = () => {
    setTheme(currentTheme => currentTheme === "light" ? "dark" : "light");
  };

  return { theme, toggleTheme };
};
