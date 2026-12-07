import React from "react";
import "./HangmanDrawing.scss";

// Componente que muestra el dibujo del ahorcado según el número de intentos.
const HangmanDrawing = ({ attempts }) => {
  return (
    // Renderiza el dibujo del ahorcado utilizando SVG. Cada parte del cuerpo se dibuja según el número de intentos realizados.
    <svg
      className="hangman-drawing"
      viewBox="0 0 180 190"
      role="img"
    >
      <path className="hangman-scaffold" d="M20 175h135M45 175V20h80v20" />
      {attempts > 0 && <circle className="hangman-part" cx="125" cy="55" r="18" />}
      {attempts > 1 && <path className="hangman-part" d="M125 73v48" />}
      {attempts > 2 && <path className="hangman-part" d="m125 85-25 20" />}
      {attempts > 3 && <path className="hangman-part" d="m125 85 25 20" />}
      {attempts > 4 && <path className="hangman-part" d="m125 121-22 28" />}
      {attempts > 5 && <path className="hangman-part" d="m125 121 22 28" />}
    </svg>
  );
};

export default HangmanDrawing;
