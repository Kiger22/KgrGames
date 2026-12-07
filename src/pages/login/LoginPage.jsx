import React from "react";
import LoginForm from "../../components/LoginForm/LoginForm.jsx";
import "./_login-page.scss";

const LoginPage = () => {
  return (
    <section className="page login-page">
      <LoginForm />
    </section>
  );
};

export default LoginPage;
