import { ArrowUpRight } from "lucide-react";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { researchHighlights } from "@/data/studio";

type ResearchSectionProps = {
  onSelectResearchProject: (projectIndex: number) => void;
};

export function ResearchSection({ onSelectResearchProject }: ResearchSectionProps) {
  return (
    <section
      className="rnd-section section-dark"
      id="research"
      aria-labelledby="research-title"
    >
      <div className="container">
        <SectionLabel number="04" label="Research & development" light />
        <div className="rnd-section__heading">
          <h2 className="display-heading display-heading--light" id="research-title">
            CURIOSITY
            <br />
            <span>INTO CREATION.</span>
          </h2>
          <div className="rnd-section__intro">
            <p>
              Our R&amp;D work gives us the freedom to explore ideas, experiment with technologies
              and build beyond conventional boundaries.
            </p>
            <a
              className="text-link text-link--light"
              href="#work"
              onClick={() => onSelectResearchProject(0)}
            >
              Explore our projects <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <div className="rnd-list">
          {researchHighlights.map((project) => (
            <a
              className="rnd-list__item"
              href="#work"
              key={project.name}
              onClick={() => onSelectResearchProject(project.projectIndex)}
            >
              <span className={`rnd-motif rnd-motif--${project.motif}`} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="rnd-list__code">{project.code}</span>
              <span className="rnd-list__name">{project.name}</span>
              <span className="rnd-list__type">Independent R&amp;D</span>
              <ArrowUpRight className="rnd-list__arrow" aria-hidden="true" size={22} />
            </a>
          ))}
        </div>
        <p className="rnd-section__footnote">INDEPENDENT EXPLORATION · PRACTICAL EXPERIMENTATION</p>
      </div>
    </section>
  );
}
