import damnexLogo from "@/assets/damnex-logo.png";

export function Footer() {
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
          <p>TECHNOLOGY · INNOVATION · CREATIVE</p>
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
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="site-footer__social" aria-label="Studio channels">
            <span>Instagram</span>
            <span>LinkedIn</span>
            <span>GitHub</span>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 DAMNEX. ALL RIGHTS RESERVED.</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
  );
}
