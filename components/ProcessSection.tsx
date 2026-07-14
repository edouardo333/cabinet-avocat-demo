import Reveal from "./Reveal";
import { IconPhone, IconAnalysis, IconOptions, IconGuidedSupport } from "./icons";

const STEPS = [
  {
    icon: IconPhone,
    title: "Première prise de contact",
    text: "Un premier échange pour comprendre votre situation et vos besoins.",
  },
  {
    icon: IconAnalysis,
    title: "Analyse",
    text: "Une analyse attentive des faits et des enjeux propres à votre dossier.",
  },
  {
    icon: IconOptions,
    title: "Explication des options",
    text: "Une présentation claire des avenues possibles, dans un langage accessible.",
  },
  {
    icon: IconGuidedSupport,
    title: "Accompagnement",
    text: "Un accompagnement rigoureux tout au long de vos démarches juridiques.",
  },
];

export default function ProcessSection() {
  return (
    <section className="process" aria-labelledby="process-title">
      <div className="container">
        <Reveal className="section-heading section-heading--light">
          <p className="eyebrow">Notre processus</p>
          <h2 id="process-title">Un déroulement clair, à chaque étape.</h2>
        </Reveal>

        <ol className="process__timeline">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 110} className="process__step">
              <span className="process__badge">
                <step.icon size={20} className="process__badge-icon" />
                <span className="process__number">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
