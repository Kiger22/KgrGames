import React from "react";
import "./button.scss";

const Button = ({ children, className = "", type = "button", ...props }) => {
  // Combina la clase comun con estilos extra sin duplicar el componente.
  const classes = ["button", className].filter(Boolean).join(" ");

  return (
    <button {...props} className={classes} type={type}>
      {children}
    </button>
  );
};

export default Button;
