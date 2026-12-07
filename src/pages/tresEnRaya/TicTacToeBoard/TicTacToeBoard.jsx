import React from "react";
import "./TicTacToeBoard.scss";

// Determinamos la posicion de la linea ganadora en el tablero.
const getWinningLinePosition = (winningLine) => {

  // Si no hay linea ganadora, retornamos un string vacio.
  if (!winningLine) return "";

  const [first, second] = winningLine;
  const firstRow = Math.floor(first / 3);
  const secondRow = Math.floor(second / 3);

  // Si las posiciones estan en la misma fila
  if (firstRow === secondRow) {
    return `row-${firstRow}`;
  }

  // Si las posiciones estan en la misma columna
  if (first % 3 === second % 3) {
    return `column-${first % 3}`;
  }

  // Si las posiciones estan en diagonal
  return first === 0 ? "diagonal-descending" : "diagonal-ascending";
};

// Componente que representa el tablero de Tres en Raya.
const TicTacToeBoard = ({ board, disabled, winningLine, onPlay }) => {
  // Determina la clase que dibuja la linea ganadora.
  const winningLinePosition = getWinningLinePosition(winningLine);
  // Creamos un array de clases y filtramos las que no sean validas, luego las unimos en un string.
  const className = [
    "tic-tac-toe-board",
    winningLinePosition && `tic-tac-toe-board--${winningLinePosition}`
  ].filter(Boolean).join(" ");

  // Renderizamos el tablero con las casillas y la linea ganadora si existe.
  return (
    <div className={className} role="group" >
      {/* Cada boton representa una casilla y envia su posicion al juego */}
      {board.map((cell, index) => (
        <button
          className={`tic-tac-toe-cell${cell ? ` tic-tac-toe-cell--${cell.toLowerCase()}` : ""}`}
          key={index}
          type="button"
          onClick={() => onPlay(index)}
          disabled={Boolean(cell) || disabled}
          aria-label={`Fila ${Math.floor(index / 3) + 1}, columna ${(index % 3) + 1}${cell ? `, ${cell}` : ", vacía"}`}
        >
          {cell}
        </button>
      ))}
      {winningLinePosition && <span className="tic-tac-toe-winning-line" aria-hidden="true" />}
    </div>
  );
};

export default TicTacToeBoard;
