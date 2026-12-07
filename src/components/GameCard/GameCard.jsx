import React from "react";
import { Link } from "react-router-dom";
import "./GameCard.scss";

const GameCard = ({ game }) => {
  return (
    <article className="game-card">
      {/* La tarjeta usa los datos del juego para abrir su pagina */}
      <Link className="game-card__link" to={game.path}>
        <img className="game-card__image" src={game.imageUrl} />
        <div className="game-card__content">
          <h2>{game.title}</h2>
          <p>{game.description}</p>
        </div>
      </Link>
    </article>
  );
};

export default GameCard;
