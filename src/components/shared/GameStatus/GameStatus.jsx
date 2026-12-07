import React from "react";
import "./GameStatus.scss";

const GameStatus = ({ children }) => {
  // Anuncia los cambios de estado a lectores de pantalla.
  return (
    <p className="game-status" aria-live="polite">
      {children}
    </p>
  );
};

export default GameStatus;
