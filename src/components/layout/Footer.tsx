import damnexLogo from "@/assets/damnex-logo.png";
import type { LegalDoc } from "@/components/ui/LegalDialog";

type FooterProps = {
  onOpenLegal: (doc: LegalDoc) => void;
};

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <a className="brand-lockup brand-lockup--footer" href="#top" aria-label="DAMNEX home">
            <span className="brand-lockup__mark">
              <img src={damnexLogo} alt="" />
            </span>
            <span className="brand-lockup__name">DAMNEX</span>
          </a>

          <div className="site-footer__info">
            <p>Damnex · Tiruchirappalli, Tamil Nadu, India</p>
            <a href="mailto:damnex.tech@gmail.com">damnex.tech@gmail.com</a>
          </div>

          <p className="site-footer__tagline">
            Ideas into experiences.
            <br />
            Possibilities into reality.
          </p>
        </div>

        <div className="site-footer__middle">
          <nav className="site-footer__nav" aria-label="Footer navigation">
            <a href="#work">Work</a>
            <a href="#what-we-do">What we do</a>
            <a href="#workshops">Workshops</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="site-footer__social" aria-label="Studio channels">
            <a
              href="https://www.linkedin.com/in/dheenadhayalan-muruganantham/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://github.com/damnex" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 Damnex. All rights reserved.</span>
          <div className="site-footer__legal">
            <button type="button" onClick={() => onOpenLegal("privacy")}>
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onOpenLegal("terms")}>
              Terms of Service
            </button>
          </div>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
  );
}
