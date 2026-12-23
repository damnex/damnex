import { SectionLabel } from "@/components/ui/SectionLabel";

export function IntroSection() {
  return (
    <section
      className="intro-section section-light"
      id="introduction"
      aria-labelledby="intro-title"
    >
      <div className="container intro-section__layout">
        <div className="intro-section__label">
          <SectionLabel number="01" label="Introduction" />
          <span className="intro-section__vertical-note">IDEAS → REALITY</span>
        </div>

        <div className="intro-section__content">
          <h2 className="display-heading display-heading--dark" id="intro-title">
            THOUGHTFULLY
            <br />
            IMAGINED.
            <br />
            <span>PURPOSEFULLY BUILT.</span>
          </h2>
          <div className="intro-section__bottom">
            <p className="intro-section__lead">At DAMNEX, ideas are the starting point.</p>
            <p className="body-copy">
              We explore possibilities through technology, experiment through innovation and express
              ideas through creative work. From independent R&amp;D projects to digital experiences
              for businesses, we bring different disciplines together to make ideas real.
            </p>
          </div>
          <div className="intro-section__signature" aria-hidden="true">
            <span>BUILD WITH INTENTION</span>
            <span className="signature-line" />
            <span>DX—001</span>
          </div>
        </div>
      </div>
    </section>
  );
}
