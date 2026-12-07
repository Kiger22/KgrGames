import React from "react";
import PageHeading from "../../components/shared/PageHeading/PageHeading.jsx";
import "./_not-found-page.scss";

const NotFoundPage = () => {
  return (
    <section className="page not-found-page">
      <PageHeading
        id="not-found-title"
        title="Página no encontrada"
        showHomeLink
      />
    </section>
  );
};

export default NotFoundPage;
