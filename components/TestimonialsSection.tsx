import Reveal from "./Reveal";
import { IconQuote } from "./icons";

const REVIEWS = [
  "Super avocat ! Qui n'a pas peur de foncer et de dire les vraies choses.",
  "Autant Richard Côté que Julie Martineau sont sur la coche.",
  "Service très impressionnant... Mme Martineau m'a été d'une aide précieuse.",
];

export default function TestimonialsSection() {
  return (
    <section id="avis" className="testimonials">
      <div className="container">
        <Reveal className="section-heading section-heading--light">
          <p className="eyebrow">Avis</p>
          <h2>La confiance de notre clientèle.</h2>
        </Reveal>

        <div className="testimonials__grid">
          {REVIEWS.map((quote, i) => (
            <Reveal key={quote} delay={i * 110} className="testimonial-card">
              <IconQuote size={28} className="testimonial-card__mark" />
              <p>{quote}</p>
            </Reveal>
          ))}
        </div>

        <p className="testimonials__source">Avis publics provenant de Google.</p>
      </div>
    </section>
  );
}
