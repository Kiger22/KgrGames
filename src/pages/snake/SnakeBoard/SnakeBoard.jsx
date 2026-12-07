import React from "react";
import "./SnakeBoard.scss";

const SnakeBoard = ({ boardSize, snake, food }) => {
  // Renderizamos el tablero de juego y las casillas de la serpiente y la comida.
  return (
    <div className="snake-board" role="img">
      {/* Convierte cada posicion del tablero en una casilla visible */}
      {Array.from({ length: boardSize * boardSize }, (_, index) => {
        const row = Math.floor(index / boardSize);
        const column = index % boardSize;
        const isSnake = snake.some(segment => segment.row === row && segment.column === column);
        const isHead = snake[0].row === row && snake[0].column === column;
        const isFood = food?.row === row && food?.column === column;
        const cellClass = isFood
          ? "snake-cell snake-cell--food"
          : isSnake
            ? `snake-cell${isHead ? " snake-cell--head" : " snake-cell--snake"}`
            : "snake-cell";

        return <span className={cellClass} key={`${row}-${column}`} />;
      })}
    </div>
  );
};

export default SnakeBoard;
