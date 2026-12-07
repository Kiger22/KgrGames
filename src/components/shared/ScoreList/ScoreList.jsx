import React from "react";
import "./ScoreList.scss";

const ScoreList = ({ title, items, className = "" }) => {
  // Permite reutilizar el marcador con distintos estilos y valores.
  const classes = ["score-list", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      {title && <h2>{title}</h2>}
      {/* Marca visualmente el valor activo cuando se indica */}
      {items.map(item => (
        <p
          className={`score-list__item${item.isActive ? " score-list__item--active" : ""}`}
          key={item.label}
          aria-current={item.isActive ? "true" : undefined}
        >
          {item.label} <span>{item.value}</span>
        </p>
      ))}
    </div>
  );
};

export default ScoreList;
