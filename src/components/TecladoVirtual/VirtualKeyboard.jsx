import React from "react";
import "./VirtualKeyboard.scss";

// Letras del teclado virtual en español.
const letterRows = ["QWERTYUIOP", "ASDFGHJKLÑ", "ZXCVBNM"].map(row => row.split(""));

const VirtualKeyboard = ({ visible, guessedLetters, disabled, onGuess }) => {
  return (
    <div
      className={`virtual-keyboard${visible ? "" : " virtual-keyboard--hidden"}`}
      id="virtual-keyboard"
      role="group"
      aria-label="Teclado virtual español"
    >
      {/* Crea las filas del teclado y marca las letras que ya se probaron */}
      {letterRows.map(row => (
        <div className="virtual-keyboard__row" key={row.join("")}>
          {row.map(letter => {
            const guessed = guessedLetters.includes(letter.toLowerCase());

            return (
              <button
                className="virtual-key"
                key={letter}
                type="button"
                onClick={() => onGuess(letter)}
                disabled={guessed || disabled}
                aria-pressed={guessed}
              >
                {letter}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default VirtualKeyboard;
