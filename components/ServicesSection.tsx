import Link from "next/link";
import Reveal from "./Reveal";
import { IconMediation, IconJusticeScale, IconArrowRight } from "./icons";

const SERVICES = [
  {
    icon: IconMediation,
    title: "Médiation familiale",
    text: "La médiation familiale offre un cadre structuré et confidentiel pour discuter des enjeux liés à une séparation, à la garde des enfants ou au partage des biens. Cette approche privilégie le dialogue afin de favoriser des ententes durables et respectueuses de chacun.",
  },
  {
    icon: IconJusticeScale,
    title: "Droit criminel",
    text: "En matière de droit criminel, une représentation rigoureuse et une compréhension claire des options disponibles sont essentielles. Le cabinet accompagne ses clients à chaque étape du processus judiciaire, avec attention et professionnalisme.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="services">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">Domaines de pratique</p>
          <h2>Des services juridiques adaptés à vos besoins.</h2>
        </Reveal>

        <div className="services__grid">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 120} className="service-card">
              <span className="service-card__icon">
                <service.icon size={36} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link href="#contact" className="service-card__link">
                En savoir plus
                <IconArrowRight size={16} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
