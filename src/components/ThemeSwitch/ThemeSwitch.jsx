import React from "react";
import { useTheme } from "./useTheme.js";
import "./ThemeSwitch.scss";

const ThemeSwitch = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  // El boton indica el tema activo y permite cambiarlo.
  return (
    <div className="theme-switch">
      <span id="theme-label">Tema</span>
      <button
        className="theme-switch__button"
        type="button"
        onClick={toggleTheme}
        aria-label={`Cambiar a tema ${isDark ? "claro" : "oscuro"}`}
        aria-pressed={isDark}
      >
        <span className="theme-switch__knob" />
      </button>
    </div>
  );
};

export default ThemeSwitch;
