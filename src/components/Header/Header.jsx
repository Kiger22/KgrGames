import React from "react";
import { Link, NavLink } from "react-router-dom";
import useArcadeMusic from "./useArcadeMusic.js";
import "./Header.scss";

const navigationLinks = [
  { to: "/login", label: "Acceso", icon: "/assets/user-minus.svg" },
  { to: "/", label: "Inicio", icon: "/assets/icons8-casa.svg", end: true }
];

const Header = () => {
  const { isPlaying, isStarting, audioError, toggleMusic } = useArcadeMusic();
  const musicLabel = isPlaying ? "Silenciar música" : "Activar música";

  return (
    <header className="header">
      <Link className="header__logo" to="/" >
        <img src="/assets/logo-solo-claro.png" />
      </Link>
      {/* Genera los enlaces del menu desde una lista */}
      <nav className="header__nav" >
        {navigationLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            title={link.label}
            aria-label={link.label}
            className="header__nav-link"
          >
            <img src={link.icon} />
          </NavLink>
        ))}
        {/* La música se activa al pulsar para respetar el bloqueo de reproducción automática del navegador. */}
        <button
          className="header__nav-link header__music-toggle"
          type="button"
          onClick={toggleMusic}
          disabled={isStarting}
          title={audioError || musicLabel}
          aria-label={audioError ? `${musicLabel}. ${audioError}` : musicLabel}
          aria-pressed={isPlaying}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 9v6h4l5 4V5L7 9H3z" />
            {isPlaying ? (
              <>
                <path d="M16 9a5 5 0 0 1 0 6" />
                <path d="M18.5 6.5a8.5 8.5 0 0 1 0 11" />
              </>
            ) : (
              <path d="m16 9 5 6m0-6-5 6" />
            )}
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default Header;
