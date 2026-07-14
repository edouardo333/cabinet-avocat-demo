import Reveal from "./Reveal";
import {
  IconEarPremium,
  IconChatPremium,
  IconJusticeScale,
  IconLockPremium,
  IconCompassPremium,
  IconMapPinPremium,
} from "./icons";

const REASONS = [
  { icon: IconEarPremium, title: "Écoute", text: "Une attention réelle portée à votre situation et à vos préoccupations." },
  { icon: IconChatPremium, title: "Communication", text: "Des explications claires, sans jargon inutile, à chaque étape." },
  { icon: IconJusticeScale, title: "Rigueur", text: "Un traitement sérieux et méthodique de chaque dossier." },
  { icon: IconLockPremium, title: "Confidentialité", text: "Un cadre discret pour aborder des enjeux souvent délicats." },
  { icon: IconCompassPremium, title: "Approche personnalisée", text: "Des conseils ajustés à votre réalité, non à un modèle standard." },
  { icon: IconMapPinPremium, title: "Présence locale", text: "Un cabinet établi à Thetford Mines, proche de sa communauté." },
];

export default function WhyUsSection() {
  return (
    <section className="why-us">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">Pourquoi nous choisir</p>
          <h2>Une équipe attentive, une pratique rigoureuse.</h2>
        </Reveal>

        <ul className="why-us__grid">
          {REASONS.map((reason, i) => (
            <Reveal as="li" key={reason.title} delay={(i % 3) * 90} className="why-us__card">
              <span className="why-us__icon">
                <reason.icon size={24} />
              </span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
