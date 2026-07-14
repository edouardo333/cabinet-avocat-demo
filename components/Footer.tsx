import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="footer__name">Côté Martineau</p>
          <p className="footer__name-sub">Avocats</p>
          <p className="footer__tagline">Médiation familiale &amp; droit criminel — Thetford Mines</p>
        </div>

        <div className="footer__col">
          <h3>Services</h3>
          <ul>
            <li>Médiation familiale</li>
            <li>Droit criminel</li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>Coordonnées</h3>
          <ul>
            <li>716 Rue Saint-Alphonse N</li>
            <li>Thetford Mines, Québec G6G 3X2</li>
            <li>
              <a href="tel:+14183359799">(418) 335-9799</a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>Liens</h3>
          <ul>
            <li>
              <Link href="#accueil">Accueil</Link>
            </li>
            <li>
              <Link href="#cabinet">Le Cabinet</Link>
            </li>
            <li>
              <Link href="#services">Services</Link>
            </li>
            <li>
              <Link href="#avis">Avis</Link>
            </li>
            <li>
              <Link href="#contact">Contact</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__legal">
          Le contenu présenté sur ce site est fourni à titre informatif seulement et ne constitue pas un avis
          juridique.
        </p>
        <hr className="footer__divider" aria-hidden="true" />
        <p className="footer__copyright">© {year} Côté Martineau, avocats. Tous droits réservés.</p>
        <p className="footer__disclaimer">Maquette de démonstration — Site non officiel.</p>
      </div>
    </footer>
  );
}
