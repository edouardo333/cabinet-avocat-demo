import Link from "next/link";
import Reveal from "./Reveal";
import { IconPhone, IconMail } from "./icons";

export default function CtaSection() {
  return (
    <section className="cta">
      <div className="container">
        <Reveal className="cta__content">
          <h2>Besoin d&rsquo;un accompagnement juridique&nbsp;?</h2>
          <p>Communiquez avec le cabinet afin de discuter de votre situation.</p>
          <div className="cta__actions">
            <a href="tel:+14183359799" className="btn btn--primary">
              <IconPhone size={18} />
              Appeler
            </a>
            <Link href="#contact" className="btn btn--outline">
              <IconMail size={18} />
              Nous écrire
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
