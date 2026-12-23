import { SectionLabel } from "@/components/ui/SectionLabel";

export function AboutSection() {
  return (
    <section className="about-section section-paper" id="about" aria-labelledby="about-title">
      <div className="container about-section__layout">
        <div className="about-section__side">
          <SectionLabel number="06" label="About DAMNEX" />
          <span className="about-section__stamp">
            INDEPENDENT
            <br />
            BY NATURE
          </span>
        </div>

        <div className="about-section__main">
          <h2 className="display-heading display-heading--dark" id="about-title">
            DIFFERENT THINKING.
            <br />
            <span>SHARED PURPOSE.</span>
          </h2>
          <div className="about-section__copy">
            <p>
              DAMNEX is a creative technology initiative built around the belief that good ideas
              deserve the opportunity to become something real.
            </p>
            <p>
              Our work spans technology development, independent R&amp;D and creative services. We
              approach every challenge with curiosity, practical thinking and a willingness to
              explore new possibilities.
            </p>
          </div>
          <div className="about-manifesto">
            <span>WE STAY CURIOUS.</span>
            <span>WE KEEP CREATING.</span>
            <span className="about-manifesto__line" />
            <span className="about-manifesto__note">A MINDSET, NOT A METHOD.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
