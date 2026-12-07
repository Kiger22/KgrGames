import React, { useEffect, useReducer, useState } from "react";
import "./_hangman-page.scss";
import Button from "../../components/Button/Button.jsx";
import GameStatus from "../../components/shared/GameStatus/GameStatus.jsx";
import PageHeading from "../../components/shared/PageHeading/PageHeading.jsx";
import ScoreList from "../../components/shared/ScoreList/ScoreList.jsx";
import HangmanDrawing from "./HangmanDrawing/HangmanDrawing.jsx";
import VirtualKeyboard from "../../components/TecladoVirtual/VirtualKeyboard.jsx";
import { WORDS } from "../../data/ahorcadoWords.js";

// Limite de errores antes de perder
const maxAttempts = 6;

// Prepara las letras para compararlas sin tildes y conserva la ñ
const normalizeLetter = (letter) => {
  return letter
    .normalize("NFD")
    .toLowerCase()
    .replace(/n\u0303/g, "ñ")
    .replace(/[\u0300-\u036f]/g, "");
};

// Crea el estado de una partida nueva
const createInitialState = () => {
  return {
    // Palabra elegida al azar, letras probadas y resultado actual
    word: WORDS[Math.floor(Math.random() * WORDS.length)],
    guessedLetters: [],
    status: "playing"
  };
};

// Escoge una palabra para reiniciar
const selectWord = () => {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
};

// Controla los cambios de la partida
const hangmanReducer = (state, action) => {
  // Al reiniciar, borra las letras anteriores y vuelve al estado inicial
  if (action.type === "restart") {
    return { word: action.word, guessedLetters: [], status: "playing" };
  }
  // Solo se aceptan letras durante la partida
  if (action.type !== "guess" || state.status !== "playing") {
    return state;
  }
  // Normaliza la letra para compararla con la palabra
  const letter = normalizeLetter(action.letter);
  // Evita letras invalidas o repetidas
  if (!/^[a-zñ]$/.test(letter) || state.guessedLetters.includes(letter)) {
    return state;
  }
  // Agrega la letra a las probadas y revisa si se gano o perdio
  const guessedLetters = [...state.guessedLetters, letter];
  // Normaliza la palabra para compararla con las letras probadas
  const normalizedWord = [...state.word].map(normalizeLetter);
  // Compara las letras probadas con la palabra para revisar si se gano
  const hasWon = normalizedWord.every(character => guessedLetters.includes(character));
  // Solo cuenta como error una letra que no aparece en la palabra
  const wrongGuesses = guessedLetters.filter(guess => !normalizedWord.includes(guess)).length;
  // Decide si la partida sigue, se gana o se pierde
  const status = hasWon ? "won" : wrongGuesses >= maxAttempts ? "lost" : "playing";

  return { ...state, guessedLetters, status };
};

// Pagina principal del juego
const HangmanPage = () => {

  // Controla el estado de la partida y las letras probadas
  const [game, dispatch] = useReducer(hangmanReducer, undefined, createInitialState);
  // Controla la visibilidad del teclado virtual
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  // Carga el marcador guardado
  const [wins, setWins] = useState(() => Number(window.localStorage.getItem("wins")) || 0);
  const [losses, setLosses] = useState(() => Number(window.localStorage.getItem("losses")) || 0);

  // Calcula los errores desde las letras probadas para mostrar el dibujo y los intentos
  const normalizedWord = [...game.word].map(normalizeLetter);
  const wrongGuesses = game.guessedLetters.filter(letter => !normalizedWord.includes(letter));
  const attempts = wrongGuesses.length;

  // Suma un punto cuando la partida llega a victoria o derrota
  useEffect(() => {
    if (game.status === "won") setWins(currentWins => currentWins + 1);
    if (game.status === "lost") setLosses(currentLosses => currentLosses + 1);
  }, [game.status]);

  // Conserva los puntos aunque se recargue la pagina
  useEffect(() => {
    window.localStorage.setItem("wins", String(wins));
    window.localStorage.setItem("losses", String(losses));
  }, [wins, losses]);

  // Escucha letras solo durante la partida y quita el evento al terminar
  useEffect(() => {
    if (game.status !== "playing") return undefined;

    const handleKeyDown = event => {
      if (event.key.length === 1 && /^[a-zñ]$/i.test(event.key)) {
        dispatch({ type: "guess", letter: event.key });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [game.status]);

  // Dibujo, palabra, estado y controles de la partida
  return (
    <section className="page game-page hangman-page">
      <PageHeading id="hangman-title" title="El Ahorcado" showHomeLink />
      <div className="hangman-layout">
        {/* Dibujo y palabra */}
        <div className="hangman-game">
          <HangmanDrawing attempts={attempts} />
          <p className="hangman-word">
            {/* Revela las letras acertadas y deja una raya en las demas posiciones */}
            {[...game.word].map((letter, index) => (
              <span className="hangman-word__letter" key={`${letter}-${index}`}>
                {game.guessedLetters.includes(normalizeLetter(letter)) ? letter : "_"}
              </span>
            ))}
          </p>
        </div>
        {/* Estado, marcador y controles */}
        <aside className="game-panel hangman-panel">
          {/* El mensaje depende del resultado o de los intentos que quedan */}
          <GameStatus>
            {game.status === "won"
              ? "¡Felicidades, has ganado!"
              : game.status === "lost"
                ? `Has perdido. La palabra era «${game.word}».`
                : `Intentos restantes: ${maxAttempts - attempts}`}
          </GameStatus>
          <p className="hangman-misses">
            Letras incorrectas: {wrongGuesses.length ? wrongGuesses.join(", ") : "ninguna"}
          </p>
          <ScoreList
            className="hangman-score__list"
            title="Marcador"
            items={[
              { label: "Victorias", value: wins },
              { label: "Derrotas", value: losses }
            ]}
          />
          {/* Empieza otra partida con una palabra nueva */}
          <Button
            className="hangman-action button--primary"
            onClick={() => dispatch({ type: "restart", word: selectWord() })}
          >
            Reiniciar partida
          </Button>
          {/* Cambia la visibilidad sin alterar la partida */}
          <Button
            className="keyboard-toggle button--secondary"
            onClick={() => setKeyboardVisible(visible => !visible)}
            aria-controls="virtual-keyboard"
            aria-expanded={keyboardVisible}
          >
            {keyboardVisible ? "Ocultar teclado virtual" : "Mostrar teclado virtual"}
          </Button>
        </aside>
      </div>
      {/* Teclado virtual */}
      {/* Desactiva las teclas al terminar y envia las letras al reducer */}
      <VirtualKeyboard
        visible={keyboardVisible}
        guessedLetters={game.guessedLetters}
        disabled={game.status !== "playing"}
        onGuess={letter => dispatch({ type: "guess", letter })}
      />
    </section>
  );
};

export default HangmanPage;
