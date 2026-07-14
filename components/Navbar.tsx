"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { IconClose, IconMenu, IconPhone } from "./icons";

const NAV_LINKS = [
  { href: "#accueil", label: "Accueil" },
  { href: "#cabinet", label: "Le Cabinet" },
  { href: "#services", label: "Services" },
  { href: "#avis", label: "Avis" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    function handleContactClick(e: MouseEvent) {
      const link = (e.target as HTMLElement).closest('a[href="#contact"]');
      if (!link) return;

      const section = document.getElementById("contact");
      if (!section) return;

      e.preventDefault();

      const heading = section.querySelector("h2") ?? section;
      const navbarEl = document.querySelector<HTMLElement>(".navbar");
      const navbarHeight = navbarEl ? navbarEl.getBoundingClientRect().height : 0;
      const headingTop = heading.getBoundingClientRect().top + window.scrollY;
      const comfortableGap = 24;
      const scrollTarget = Math.max(headingTop - navbarHeight - comfortableGap, 0);

      window.scrollTo({ top: scrollTarget, behavior: "smooth" });
      history.pushState(null, "", "#contact");
    }

    document.addEventListener("click", handleContactClick);
    return () => document.removeEventListener("click", handleContactClick);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <Link href="#accueil" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          <Image
            src="/images/logo-cote-martineau.jpg"
            alt="Côté Martineau, Avocats"
            width={545}
            height={203}
            className="navbar__logo-image"
            priority
          />
        </Link>

        <nav className="navbar__nav" aria-label="Navigation principale">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a href="tel:+14183359799" className="navbar__phone">
            <IconPhone size={16} />
            <span>(418) 335-9799</span>
          </a>
          <Link href="#contact" className="btn btn--primary btn--sm">
            Prendre contact
          </Link>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}>
        <nav aria-label="Menu mobile">
          <ul>
            {NAV_LINKS.map((link, i) => (
              <li key={link.href} style={{ transitionDelay: `${i * 45 + 60}ms` }}>
                <Link href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__footer">
          <a href="tel:+14183359799" className="mobile-menu__phone">
            <IconPhone size={18} />
            (418) 335-9799
          </a>
          <Link href="#contact" className="btn btn--primary" onClick={() => setMenuOpen(false)}>
            Prendre contact
          </Link>
        </div>
      </div>
    </header>
  );
}
