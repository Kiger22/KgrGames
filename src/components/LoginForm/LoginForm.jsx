import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "../Button/Button.jsx";
import "./LoginForm.scss";

const LoginForm = () => {
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  // El acceso es de demostracion: no envia ni guarda credenciales.
  const onSubmit = () => {
    setMessage("El acceso de usuarios todavía no está disponible.");
  };

  return (
    <form className="login-form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <span className="login-form__decoration login-form__decoration--one" aria-hidden="true" />
      <span className="login-form__decoration login-form__decoration--two" aria-hidden="true" />
      <span className="login-form__decoration login-form__decoration--three" aria-hidden="true" />
      <h1 className="login-form__greeting" id="login-title">Hola!!</h1>
      <p className="login-form__hint">Esta pantalla es una demostración; no se guardan tus datos.</p>

      {/* Validacion del correo */}
      <label className="login-form__label" htmlFor="email">Correo electrónico</label>
      <input
        {...register("email", {
          required: "Escribe tu correo electrónico.",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Escribe un correo electrónico válido."
          }
        })}
        id="email"
        type="email"
        placeholder="Email"
        autoComplete="email"
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email ? "email-error" : undefined}
        aria-required="true"
      />
      {errors.email && <p className="login-form__error" id="email-error" role="alert">{errors.email.message}</p>}

      {/* Validacion de la contraseña */}
      <label className="login-form__label" htmlFor="password">Contraseña</label>
      <input
        {...register("password", { required: "Escribe tu contraseña." })}
        id="password"
        type="password"
        placeholder="Contraseña"
        autoComplete="current-password"
        aria-invalid={Boolean(errors.password)}
        aria-describedby={errors.password ? "password-error" : undefined}
        aria-required="true"
      />
      {errors.password && <p className="login-form__error" id="password-error" role="alert">{errors.password.message}</p>}

      <Button className="login-form__submit" type="submit">Entrar</Button>
      {message && <p className="login-form__message" role="status">{message}</p>}
    </form>
  );
};

export default LoginForm;
