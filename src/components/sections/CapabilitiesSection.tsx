import { SectionLabel } from "@/components/ui/SectionLabel";
import { creativeCapabilities, projectGroups } from "@/data/studio";

type CapabilitiesSectionProps = {
  onSelectCreativeProject: (projectIndex: number) => void;
};

export function CapabilitiesSection({ onSelectCreativeProject }: CapabilitiesSectionProps) {
  return (
    <section
      className="capabilities-section section-light"
      id="capabilities"
      aria-labelledby="capabilities-title"
    >
      <div className="container capabilities-section__layout">
        <div className="capabilities-section__intro">
          <SectionLabel number="05" label="Creative capabilities" />
          <h2 className="display-heading display-heading--dark" id="capabilities-title">
            BEYOND THE IDEA.
            <br />
            <span>INTO THE IDENTITY.</span>
          </h2>
          <p className="body-copy">
            We help ideas take visual form through thoughtful branding, creative communication and
            digital design.
          </p>
        </div>

        <div className="capability-list">
          {creativeCapabilities.map((capability) => (
            <article className="capability-row" key={capability.number}>
              <span className="capability-row__number">{capability.number}</span>
              <div>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </div>
              <span className="capability-row__arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </div>

      <div className="container creative-gallery">
        <div className="creative-gallery__heading">
          <span>CREATIVE WORK</span>
          <span>SELECTED IDENTITIES &amp; EXPERIENCES</span>
        </div>
        <div className="creative-gallery__list">
          {projectGroups.branding.map((project, index) => (
            <a
              className={`creative-work creative-work--${index + 1}`}
              href="#work"
              key={project.name}
              onClick={() => onSelectCreativeProject(index)}
            >
              <span className="creative-work__index">0{index + 1}</span>
              <span className="creative-work__name">{project.name}</span>
              <span className="creative-work__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
