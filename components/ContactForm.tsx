"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="contact-form contact-form--done" role="status">
        <h3>Merci de votre message.</h3>
        <p>
          Ceci est une maquette de démonstration : le formulaire n&rsquo;est pas relié à une messagerie réelle.
          Pour une demande réelle, merci de communiquer par téléphone.
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <label htmlFor="name">Nom</label>
        <input id="name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="contact-form__row contact-form__row--split">
        <div>
          <label htmlFor="phone">Téléphone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="email">Courriel</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="contact-form__row">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required />
      </div>
      <button type="submit" className="btn btn--primary">
        Envoyer le message
      </button>
      <p className="contact-form__note">
        Formulaire de démonstration à titre visuel seulement.
      </p>
    </form>
  );
}
