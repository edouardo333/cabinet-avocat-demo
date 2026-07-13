import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import { IconMapPin, IconPhone, IconClock, IconRoute } from "./icons";

const HOURS = [
  { day: "Lundi", hours: "8 h 30 – 16 h 30" },
  { day: "Mardi", hours: "8 h 30 – 16 h 30" },
  { day: "Mercredi", hours: "8 h 30 – 16 h 30" },
  { day: "Jeudi", hours: "8 h 30 – 16 h 30" },
  { day: "Vendredi", hours: "8 h 30 – 12 h 00" },
  { day: "Samedi", hours: "Fermé" },
  { day: "Dimanche", hours: "Fermé" },
];

const ADDRESS = "716 Rue Saint-Alphonse N, Thetford Mines, QC G6G 3X2";
const MAP_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;

export default function ContactSection() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Discutons de votre situation.</h2>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__info">
            <ul className="contact__details">
              <li>
                <IconMapPin size={20} />
                <div>
                  <strong>Adresse</strong>
                  <span>716 Rue Saint-Alphonse N, Thetford Mines, Québec G6G 3X2</span>
                </div>
              </li>
              <li>
                <IconPhone size={20} />
                <div>
                  <strong>Téléphone</strong>
                  <a href="tel:+14183359799">(418) 335-9799</a>
                </div>
              </li>
              <li>
                <IconClock size={20} />
                <div>
                  <strong>Horaires</strong>
                  <table className="contact__hours">
                    <caption className="sr-only">Heures d&rsquo;ouverture</caption>
                    <tbody>
                      {HOURS.map((h) => (
                        <tr key={h.day}>
                          <th scope="row">{h.day}</th>
                          <td>{h.hours}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </li>
            </ul>

            <div className="contact__buttons">
              <a href="tel:+14183359799" className="btn btn--primary btn--sm">
                <IconPhone size={16} />
                Téléphoner
              </a>
              <a href={MAP_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn--outline btn--sm">
                <IconRoute size={16} />
                Itinéraire
              </a>
            </div>

            <div className="contact__map">
              <iframe
                src={MAP_EMBED_SRC}
                title="Localisation du cabinet Côté Martineau, avocats"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="contact__form-wrap">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
