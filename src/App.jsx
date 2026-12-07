import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.scss";
import Footer from "./components/Footer/Footer.jsx";
import Header from "./components/Header/Header.jsx";
import HangmanPage from "./pages/ahorcado/HangmanPage.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import LoginPage from "./pages/login/LoginPage.jsx";
import NotFoundPage from "./pages/not-found/NotFoundPage.jsx";
import SnakePage from "./pages/snake/SnakePage.jsx";
import TicTacToePage from "./pages/tresEnRaya/TicTacToePage.jsx";

const App = () => {
  return (
    <>
      <Header />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tres-en-raya" element={<TicTacToePage />} />
          <Route path="/snake" element={<SnakePage />} />
          <Route path="/ahorcado" element={<HangmanPage />} />
          <Route path="/login" element={<LoginPage />} />
          {/* Esta ruta se usa cuando la direccion no coincide con ninguna pagina */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default App;
