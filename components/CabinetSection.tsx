import Image from "next/image";
import Reveal from "./Reveal";

export default function CabinetSection() {
  return (
    <section id="cabinet" className="cabinet">
      <div className="container cabinet__grid">
        <Reveal className="cabinet__media">
          <div className="cabinet__frame">
            <Image
              src="/images/porte-avocat.png"
              alt="Porte d'entrée du cabinet Côté Martineau, avocats, à Thetford Mines"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
              quality={100}
              priority={false}
              style={{ objectFit: "cover", objectPosition: "center top" }}
            />
            <span className="cabinet__caption">Côté Martineau, avocats — Thetford Mines</span>
          </div>
        </Reveal>

        <Reveal delay={100} className="cabinet__content">
          <p className="eyebrow">Le cabinet</p>
          <h2>Une approche juridique humaine et rigoureuse.</h2>
          <p className="cabinet__lead">
            Le cabinet Côté Martineau, avocats, accompagne sa clientèle de Thetford Mines et des environs
            dans des dossiers de médiation familiale et de droit criminel.
          </p>
          <p>
            Chaque situation est différente et mérite une attention particulière. Notre approche privilégie
            l&rsquo;écoute, la clarté des explications et un accompagnement rigoureux tout au long des démarches
            juridiques, dans un cadre confidentiel et respectueux du rythme de chacun.
          </p>
          <p>
            Nous croyons qu&rsquo;une relation de confiance, bâtie sur une communication transparente, est
            essentielle pour traverser sereinement les étapes d&rsquo;un processus juridique.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
