import { ArrowUpRight } from "lucide-react";

import damnexLogo from "@/assets/damnex-logo.png";

type HeroSectionProps = {
  onOpenContact: () => void;
};

const HERO_PILLARS = [
  { code: "01", label: "Technology" },
  { code: "02", label: "Innovation" },
  { code: "03", label: "Creative" },
] as const;

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="hero-section__grid" aria-hidden="true" />
      <div className="hero-section__glow" aria-hidden="true" />

      <div className="hero-section__inner container">
        <div className="hero-section__columns">
          <div className="hero-copy">
            <h1 id="hero-title">
              IDEAS DESERVE
              <br />
              <span>TO BE BUILT.</span>
            </h1>
            <p className="hero-copy__description">
              We bring technology, innovation and creativity together to turn possibilities into
              meaningful digital experiences and real-world solutions.
            </p>

            <div className="hero-actions">
              <a className="button button--blue" href="#work">
                Explore our work <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <button type="button" className="button button--ghost" onClick={onOpenContact}>
                Start a project <ArrowUpRight aria-hidden="true" size={16} />
              </button>
            </div>

            <div className="hero-pillars" aria-label="Core studio pillars">
              {HERO_PILLARS.map((pillar) => (
                <div className="hero-pillar" key={pillar.code}>
                  <span>{pillar.code}</span>
                  <strong>{pillar.label}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-emblem" aria-label="The official DAMNEX emblem">
            <div className="hero-emblem__ring hero-emblem__ring--outer" aria-hidden="true">
              <i />
              <i />
            </div>
            <div className="hero-emblem__ring hero-emblem__ring--inner" aria-hidden="true" />
            <div className="hero-emblem__axis hero-emblem__axis--h" aria-hidden="true" />
            <div className="hero-emblem__axis hero-emblem__axis--v" aria-hidden="true" />
            <div className="hero-emblem__medallion">
              <img src={damnexLogo} alt="DAMNEX logo" fetchPriority="high" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
