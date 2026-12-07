import React from "react";
import GameCard from "../../components/GameCard/GameCard.jsx";
import PageHeading from "../../components/shared/PageHeading/PageHeading.jsx";
import { GAMES } from "../../data/games.js";
import "./_home-page.scss";

const HomePage = () => {
  return (
    <section className="page home-page">
      <PageHeading id="home-title" title="Game Hub" />
      <div className="game-list">
        {GAMES.map(game => <GameCard key={game.path} game={game} />)}
      </div>
    </section>
  );
};

export default HomePage;
