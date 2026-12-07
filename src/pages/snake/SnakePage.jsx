import React, { useEffect, useReducer, useState } from "react";
import Button from "../../components/Button/Button.jsx";
import GameStatus from "../../components/shared/GameStatus/GameStatus.jsx";
import PageHeading from "../../components/shared/PageHeading/PageHeading.jsx";
import ScoreList from "../../components/shared/ScoreList/ScoreList.jsx";
import SnakeBoard from "./SnakeBoard/SnakeBoard.jsx";
import SnakeControls from "./SnakeControls/SnakeControls.jsx";
import "./_snake-page.scss";

const boardSize = 10;
const pointsPerLevel = 5;

// Cada nivel tiene un intervalo de tiempo para mover la serpiente, que se acorta al subir de nivel.
const tickIntervalsMs = [300, 275, 250, 225, 200, 175, 150, 125, 100];

// Relaciona cada direccion con el cambio que hace en las casillas.
const directions = {
  up: { row: -1, column: 0 },
  down: { row: 1, column: 0 },
  left: { row: 0, column: -1 },
  right: { row: 0, column: 1 }
};
// Relacionamos cada direccion con la opuesta, para impedir girar hacia atras.
const oppositeDirections = {
  up: "down",
  down: "up",
  left: "right",
  right: "left"
};
// Relacionamos cada tecla con la direccion que representa.
const keyDirections = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  KeyW: "up",
  KeyS: "down",
  KeyA: "left",
  KeyD: "right"
};

// Preparamos la serpiente, la comida y el record guardado para empezar.
const createInitialState = (highScore = Number(window.localStorage.getItem("maxScore")) || 0) => {
  return {
    snake: [{ row: 4, column: 3 }, { row: 4, column: 2 }],
    food: { row: 4, column: 6 },
    direction: "right",
    score: 0,
    highScore,
    status: "ready"
  };
};

// Buscamos las casillas libres y colocamos la comida en una de ellas.
const getNextFood = (snake, randomValue) => {
  const emptyCells = [];

  // Recorremos todas las casillas del tablero y guardamos las que no estan ocupadas por la serpiente.
  for (let row = 0; row < boardSize; row++) {
    for (let column = 0; column < boardSize; column++) {
      const occupied = snake.some(segment => segment.row === row && segment.column === column);
      if (!occupied) emptyCells.push({ row, column });
    }
  }

  // Si no hay casillas libres, devolvemos null para indicar que el jugador ha ganado.
  if (emptyCells.length === 0) return null;
  return emptyCells[Math.floor(randomValue * emptyCells.length)];
};

// Reducimos el estado de la partida a partir de las acciones que se producen.
const snakeReducer = (state, action) => {

  // Conservamos el record y reiniciamos el resto de la partida.
  if (action.type === "start") {
    return { ...createInitialState(state.highScore), status: "playing" };
  }

  // Cambiamos la direccion de la serpiente, si no es hacia atras.
  if (action.type === "turn") {
    // Impedimos girar directamente hacia la parte de atras de la serpiente.
    if (state.status !== "playing" || oppositeDirections[state.direction] === action.direction) {
      return state;
    }

    return { ...state, direction: action.direction };
  }

  // Movemos la serpiente, comprobando si ha chocado o ha comido.
  if (action.type !== "tick" || state.status !== "playing") {
    return state;
  }

  const movement = directions[state.direction];
  const head = {
    row: state.snake[0].row + movement.row,
    column: state.snake[0].column + movement.column
  };
  const eatsFood = head.row === state.food.row && head.column === state.food.column;
  // La cola puede avanzar a su casilla actual, excepto cuando la serpiente come.
  const bodyToCheck = eatsFood ? state.snake : state.snake.slice(0, -1);
  const hitWall = head.row < 0 || head.row >= boardSize || head.column < 0 || head.column >= boardSize;
  const hitSnake = bodyToCheck.some(segment => segment.row === head.row && segment.column === head.column);

  // Si la serpiente choca con la pared o consigo misma, el jugador pierde.
  if (hitWall || hitSnake) {
    return { ...state, status: "lost" };
  }

  // Al comer, la serpiente crece; en otro caso, su cola avanza.
  const snake = eatsFood
    ? [head, ...state.snake]
    : [head, ...state.snake.slice(0, -1)];
  const score = state.score + (eatsFood ? 1 : 0);
  const food = eatsFood ? getNextFood(snake, action.randomValue) : state.food;

  return {
    ...state,
    snake,
    food,
    score,
    highScore: Math.max(state.highScore, score),
    status: eatsFood && !food ? "won" : "playing"
  };
};

// Componente principal de la página del juego.
const SnakePage = () => {
  const [game, dispatch] = useReducer(snakeReducer, undefined, createInitialState);
  const [controlsVisible, setControlsVisible] = useState(false);
  // Cada cinco puntos aumenta el nivel y la velocidad.
  const levelIndex = Math.min(Math.floor(game.score / pointsPerLevel), tickIntervalsMs.length - 1);
  const level = levelIndex + 1;

  // Guardamos el record en localStorage cada vez que cambia.
  useEffect(() => {
    window.localStorage.setItem("maxScore", String(game.highScore));
  }, [game.highScore]);

  // Escuchamos las teclas para empezar la partida y dirigir la serpiente.
  useEffect(() => {
    const handleKeyDown = event => {
      // Si la partida no ha empezado, Enter inicia el juego.
      if (event.code === "Enter" && game.status !== "playing") {
        event.preventDefault();
        dispatch({ type: "start" });
        return;
      }

      // Si la partida no está en curso, no hacemos nada.
      if (game.status !== "playing") return;
      const direction = keyDirections[event.code];
      // Si la tecla no es de dirección, no hacemos nada.
      if (!direction) return;
      event.preventDefault();
      dispatch({ type: "turn", direction });
    };

    // Añadimos y eliminamos el listener de teclado.
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [game.status]);

  // Movemos la serpiente con un intervalo que se acorta al subir de nivel.
  useEffect(() => {
    if (game.status !== "playing") return undefined;

    // Mueve la serpiente con un intervalo que se acorta al subir de nivel.
    const intervalId = window.setInterval(() => {
      dispatch({ type: "tick", randomValue: Math.random() });
    }, tickIntervalsMs[levelIndex]);

    return () => window.clearInterval(intervalId);
  }, [game.status, levelIndex]);

  // Mostramos un texto diferente según el estado de la partida.
  const statusText = game.status === "ready"
    ? "Pulsa «Jugar» para empezar."
    : game.status === "playing"
      ? "Usa las flechas o WASD para moverte."
      : game.status === "won"
        ? "¡Has llenado el tablero!"
        : "Fin de la partida.";

  // Cambiamos la dirección de la serpiente desde los controles.
  const changeDirection = direction => dispatch({ type: "turn", direction });

  // Tablero, marcador y controles de la partida.
  return (
    <section className="page game-page snake-page">
      <PageHeading id="snake-title" title="Nokia Snake" showHomeLink />
      <div className="snake-layout">
        <SnakeBoard boardSize={boardSize} snake={game.snake} food={game.food} />
        <aside className="game-panel snake-panel">
          <GameStatus>{statusText}</GameStatus>
          <ScoreList
            items={[
              { label: "Nivel", value: level },
              { label: "Puntuación", value: game.score },
              { label: "Récord", value: game.highScore }
            ]}
          />
          <Button
            className="snake-action button--primary"
            onClick={() => dispatch({ type: "start" })}
          >
            {game.status === "playing"
              ? "Reiniciar"
              : game.status === "ready"
                ? "Jugar"
                : "Volver a jugar"}
          </Button>
          <Button
            className="snake-action button--secondary"
            onClick={() => setControlsVisible(visible => !visible)}
            aria-controls="snake-controls"
            aria-expanded={controlsVisible}
          >
            {controlsVisible ? "Ocultar controles" : "Mostrar controles"}
          </Button>
          <SnakeControls
            visible={controlsVisible}
            disabled={game.status !== "playing"}
            onDirectionChange={changeDirection}
          />
        </aside>
      </div>
    </section>
  );
};

export default SnakePage;
