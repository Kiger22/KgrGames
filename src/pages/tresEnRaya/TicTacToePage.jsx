import React, { useEffect, useReducer } from "react";
import Button from "../../components/Button/Button.jsx";
import GameStatus from "../../components/shared/GameStatus/GameStatus.jsx";
import PageHeading from "../../components/shared/PageHeading/PageHeading.jsx";
import ScoreList from "../../components/shared/ScoreList/ScoreList.jsx";
import TicTacToeBoard from "./TicTacToeBoard/TicTacToeBoard.jsx";
import "./_tic-tac-toe-page.scss";

// Combinaciones de casillas que forman una linea ganadora.
const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

// Devuelvemos la linea ganadora si hay un ganador, o null si no lo hay.
const getWinningLine = (board) => {
  for (const line of winningLines) {
    const [first, second, third] = line;

    if (board[first] && board[first] === board[second] && board[first] === board[third]) {
      return line;
    }
  }

  return null;
};

// Eligimos quien empieza y cargamos los puntos guardados.
const createInitialState = () => {
  const startingPlayer = Math.random() < 0.5 ? "X" : "O";

  return {
    board: Array(9).fill(null),
    currentPlayer: startingPlayer,
    startingPlayer,
    winner: null,
    winningLine: null,
    isDraw: false,
    scores: {
      X: Number(window.localStorage.getItem("player1Score")) || 0,
      O: Number(window.localStorage.getItem("player2Score")) || 0
    }
  };
};

// Gestionamos el estado del juego.
const gameReducer = (state, action) => {

  // Solo se permite reiniciar cuando la ronda ya termino.
  if (action.type === "reset") {
    if (!state.winner && !state.isDraw) {
      return state;
    }

    // El jugador que perdió empieza la siguiente ronda, o el que ganó si hubo empate.
    const startingPlayer = state.winner
      || (state.startingPlayer === "X" ? "O" : "X");

    return {
      ...state,
      board: Array(9).fill(null),
      currentPlayer: startingPlayer,
      startingPlayer,
      winner: null,
      winningLine: null,
      isDraw: false
    };
  }
  // Ignora jugadas fuera de turno, en casillas ocupadas o tras acabar la ronda.
  if (action.type !== "play" || state.winner || state.isDraw || state.board[action.index]) {
    return state;
  }

  // Actualiza el tablero y comprueba si hay un ganador o empate.
  const board = [...state.board];
  board[action.index] = state.currentPlayer;
  const winningLine = getWinningLine(board);
  const winner = winningLine ? board[winningLine[0]] : null;
  const isDraw = !winner && board.every(Boolean);
  // El marcador solo cambia si hay un ganador.
  const scores = winner
    ? { ...state.scores, [winner]: state.scores[winner] + 1 }
    : state.scores;

  return {
    board,
    startingPlayer: state.startingPlayer,
    currentPlayer: winner || isDraw ? state.currentPlayer : state.currentPlayer === "X" ? "O" : "X",
    winner,
    winningLine,
    isDraw,
    scores
  };
};

// Componente principal de la página del juego.
const TicTacToePage = () => {
  const [game, dispatch] = useReducer(gameReducer, undefined, createInitialState);
  const gameOver = Boolean(game.winner || game.isDraw);

  // Guardamos los puntos de ambos jugadores en el navegador cada vez que cambian.
  useEffect(() => {
    window.localStorage.setItem("player1Score", String(game.scores.X));
    window.localStorage.setItem("player2Score", String(game.scores.O));
  }, [game.scores]);

  // Mostramos el turno actual, o el resultado de la partida si ya terminó.
  let status = `Turno del jugador ${game.currentPlayer === "X" ? "1" : "2"}`;
  if (game.winner) {
    status = `¡Gana el jugador ${game.winner === "X" ? "1" : "2"}!`;
  } else if (game.isDraw) {
    status = "La partida terminó en empate.";
  }

  // Tablero, turno actual y marcador.
  return (
    <section className="page game-page tic-tac-toe-page" >
      <PageHeading id="tic-tac-toe-title" title="Tres en Raya" showHomeLink />
      <div className="tic-tac-toe-layout">
        <TicTacToeBoard
          board={game.board}
          disabled={gameOver}
          winningLine={game.winningLine}
          onPlay={index => dispatch({ type: "play", index })}
        />
        <aside className="game-panel" aria-label="Estado de la partida">
          <GameStatus>{status}</GameStatus>
          <ScoreList
            title="Marcador"
            items={[
              {
                label: "Jugador 1",
                value: game.scores.X,
                isActive: !gameOver && game.currentPlayer === "X"
              },
              {
                label: "Jugador 2",
                value: game.scores.O,
                isActive: !gameOver && game.currentPlayer === "O"
              }
            ]}
          />
          {gameOver && (
            <Button onClick={() => dispatch({ type: "reset" })}>
              Volver a jugar
            </Button>
          )}
        </aside>
      </div>
    </section>
  );
};

export default TicTacToePage;
