import Reveal from "./Reveal";
import { IconMediation, IconLockPremium, IconCompassPremium, IconMapPinPremium } from "./icons";

const ITEMS = [
  {
    icon: IconMediation,
    title: "Approche humaine",
    text: "Une écoute attentive de chaque situation, dans le respect des personnes concernées.",
  },
  {
    icon: IconLockPremium,
    title: "Confidentialité",
    text: "Un cadre discret et rigoureux pour la protection de vos renseignements.",
  },
  {
    icon: IconCompassPremium,
    title: "Accompagnement personnalisé",
    text: "Des conseils adaptés à la réalité propre de chaque dossier.",
  },
  {
    icon: IconMapPinPremium,
    title: "Présence locale",
    text: "Un cabinet enraciné dans la communauté de Thetford Mines.",
  },
];

export default function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Nos engagements">
      <div className="container">
        <ul className="trust-bar__grid">
          {ITEMS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 80} className="trust-bar__item">
              <span className="trust-bar__icon">
                <item.icon size={26} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
