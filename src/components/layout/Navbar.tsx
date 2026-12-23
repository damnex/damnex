import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import damnexLogo from "@/assets/damnex-logo.png";
import { navLinks } from "@/data/studio";

type NavbarProps = {
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
  onOpenContact: (topic?: string) => void;
};

export function Navbar({ menuOpen, onMenuOpenChange, onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 16);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onMenuOpenChange(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, onMenuOpenChange]);

  const closeMenu = () => onMenuOpenChange(false);

  const handleOpenContact = () => {
    closeMenu();
    onOpenContact();
  };

  return (
    <header
      className={`site-nav${isScrolled ? " site-nav--scrolled" : ""}${menuOpen ? " site-nav--open" : ""}`}
    >
      <div className="site-nav__inner">
        <a className="brand-lockup" href="#top" aria-label="DAMNEX home">
          <span className="brand-lockup__mark">
            <img src={damnexLogo} alt="" />
          </span>
          <span className="brand-lockup__name">DAMNEX</span>
        </a>

        <nav className="site-nav__links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <button type="button" className="nav-talk" onClick={() => onOpenContact()}>
          Let’s talk <ArrowUpRight aria-hidden="true" size={15} />
        </button>

        <button
          className="site-nav__menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => onMenuOpenChange(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>

      <span className="site-nav__progress" aria-hidden="true" />

      {menuOpen && (
        <nav className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              <span>{link.num}</span> {link.label} <ArrowUpRight aria-hidden="true" size={20} />
            </a>
          ))}
          <button type="button" className="mobile-navigation__cta" onClick={handleOpenContact}>
            <span>04</span> Let’s talk <ArrowUpRight aria-hidden="true" size={20} />
          </button>
          <p>TECHNOLOGY · INNOVATION · CREATIVE</p>
        </nav>
      )}
    </header>
  );
}
