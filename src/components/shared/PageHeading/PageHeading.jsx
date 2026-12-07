import React from "react";
import { Link } from "react-router-dom";
import "./PageHeading.scss";

const PageHeading = ({ id, title, description, showHomeLink = false }) => {
  return (
    <header className="page-heading">
      {showHomeLink && (
        <Link
          className="page-heading__home-link"
          to="/"
        >
          ←
        </Link>
      )}
      <h1 id={id}>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
};

export default PageHeading;
