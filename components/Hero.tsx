import Link from "next/link";
import Image from "next/image";
import { IconArrowRight } from "./icons";

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero__texture" aria-hidden="true">
        <Image src="/images/hero-texture.svg" alt="" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
      </div>
      <div className="hero__inner">
        <p className="hero__kicker hero-anim hero-anim--1">Côté Martineau, avocats</p>
        <h1 className="hero__title hero-anim hero-anim--2">
          Une représentation juridique fondée sur la rigueur, l&rsquo;écoute et la confiance.
        </h1>
        <p className="hero__subtitle hero-anim hero-anim--3">
          Accompagnement en médiation familiale et en droit criminel à Thetford Mines.
        </p>
        <div className="hero__actions hero-anim hero-anim--4">
          <Link href="#contact" className="btn btn--primary">
            Prendre contact
          </Link>
          <Link href="#cabinet" className="btn btn--outline">
            Découvrir le cabinet
            <IconArrowRight size={18} />
          </Link>
        </div>
      </div>
      <div className="hero__scroll-cue hero-anim hero-anim--5" aria-hidden="true">
        <div className="hero__scroll-float">
          <span className="hero__scroll-mouse">
            <span className="hero__scroll-dot" />
          </span>
          <span className="hero__scroll-line" />
        </div>
      </div>
    </section>
  );
}
