import Reveal from "./Reveal";
import { IconQuote, IconStar } from "./icons";

const REVIEWS = [
  "Super avocat ! Qui n'a pas peur de foncer et de dire les vraies choses.",
  "Autant Richard Côté que Julie Martineau sont sur la coche.",
  "Service très impressionnant... Mme Martineau m'a été d'une aide précieuse.",
];

function Stars({ size = 16 }: { size?: number }) {
  return (
    <span className="testimonial-card__stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <IconStar key={i} size={size} />
      ))}
    </span>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="avis" className="testimonials">
      <div className="container">
        <Reveal className="section-heading section-heading--light">
          <p className="eyebrow">Avis</p>
          <h2>La confiance de notre clientèle.</h2>
          <span className="testimonials__badge">
            <span className="testimonials__badge-dots" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="testimonials__badge-divider" aria-hidden="true" />
            <span className="testimonials__badge-text">Avis Google</span>
            <span className="testimonials__badge-divider" aria-hidden="true" />
            <Stars size={11} />
          </span>
        </Reveal>

        <div className="testimonials__grid">
          {REVIEWS.map((quote, i) => (
            <Reveal key={quote} delay={i * 110} className="testimonial-card">
              <div className="testimonial-card__top">
                <Stars />
                <IconQuote size={26} className="testimonial-card__mark" />
              </div>
              <p>{quote}</p>
            </Reveal>
          ))}
        </div>

        <p className="testimonials__source">Avis publics provenant de Google.</p>
      </div>
    </section>
  );
}
