import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

import { projectGroups, type ProjectCategory } from "@/data/studio";
import { NAV_HEIGHT } from "@/hooks/useSmoothScroll";

type WorkSectionProps = {
  activeCategory: ProjectCategory;
  activeIndex: number;
  onSelectCategory: (category: ProjectCategory) => void;
  onSelectIndex: (index: number) => void;
  onJumpToStep: (index: number) => void;
  isProgrammaticScroll: () => boolean;
  onAskAboutProject: (projectName: string) => void;
};

function getCardState(index: number, activeIndex: number): string {
  const diff = index - activeIndex;
  if (diff === 0) return "active";
  if (diff === 1) return "next-1";
  if (diff === 2) return "next-2";
  if (diff > 2) return "next-far";
  return "prev";
}

export function WorkSection({
  activeCategory,
  activeIndex,
  onSelectCategory,
  onSelectIndex,
  onJumpToStep,
  isProgrammaticScroll,
  onAskAboutProject,
}: WorkSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const dragStart = useRef<number | null>(null);
  const lastScrollY = useRef<number>(typeof window === "undefined" ? 0 : window.scrollY);
  const activeProjects = projectGroups[activeCategory];
  const safeIndex = activeIndex < activeProjects.length ? activeIndex : 0;
  const activeProject = activeProjects[safeIndex] ?? activeProjects[0];

  const changeProject = useCallback(
    (direction: -1 | 1) => {
      const count = activeProjects.length;
      onJumpToStep((safeIndex + direction + count) % count);
    },
    [activeProjects.length, safeIndex, onJumpToStep],
  );

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === lastScrollY.current) return;
      lastScrollY.current = window.scrollY;

      if (isProgrammaticScroll() || window.innerWidth <= 760) return;
      const section = sectionRef.current;
      if (!section) return;

      const stepHeight = Math.max(1, window.innerHeight - NAV_HEIGHT);
      const rect = section.getBoundingClientRect();
      if (rect.height <= stepHeight * 1.15) return;

      const scrolledInto = NAV_HEIGHT - rect.top;
      if (scrolledInto < -stepHeight * 0.2 || scrolledInto > rect.height) return;

      const nextStep = Math.max(
        0,
        Math.min(
          activeProjects.length - 1,
          Math.floor((scrolledInto + stepHeight * 0.42) / stepHeight),
        ),
      );
      if (nextStep !== safeIndex) {
        onSelectIndex(nextStep);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeProjects.length, safeIndex, onSelectIndex, isProgrammaticScroll]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (
        event.target instanceof Element &&
        event.target.closest("input, textarea, select, [role='dialog']")
      ) {
        return;
      }

      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const isInView =
        rect.height === 0 ||
        (rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25);

      if (!isInView) return;
      event.preventDefault();
      changeProject(event.key === "ArrowRight" ? 1 : -1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [changeProject]);

  return (
    <section
      ref={sectionRef}
      className="work-section section-dark"
      id="work"
      data-scroll-steps={activeProjects.length}
      aria-labelledby="work-title"
    >
      <div
        className="work-sticky"
        onPointerDown={(event) => {
          if (event.target instanceof Element && event.target.closest("button, a")) return;
          dragStart.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          const origin = dragStart.current;
          if (origin === null) return;
          const distance = event.clientX - origin;
          dragStart.current = null;
          if (distance > 54) changeProject(-1);
          if (distance < -54) changeProject(1);
        }}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
      >
        <div className="work-ambient" aria-hidden="true" />

        <div className="container work-section__container work-section__container--centered">
          <div className="work-section__header work-section__header--centered">
            <h2 className="display-heading display-heading--light" id="work-title">
              A COLLECTION OF <span>IDEAS IN ACTION.</span>
            </h2>

            <div className="project-tabs" role="tablist" aria-label="Project categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "branding"}
                aria-controls="project-panel"
                className={activeCategory === "branding" ? "is-active" : ""}
                onClick={() => onSelectCategory("branding")}
              >
                Branding &amp; digital
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "rnd"}
                aria-controls="project-panel"
                className={activeCategory === "rnd" ? "is-active" : ""}
                onClick={() => onSelectCategory("rnd")}
              >
                R&amp;D projects
              </button>
            </div>
          </div>

          <div className="card-deck-stage">
            <button
              type="button"
              className="deck-nav-btn deck-nav-btn--prev"
              aria-label="Previous project"
              onClick={() => changeProject(-1)}
            >
              <ArrowLeft aria-hidden="true" size={18} />
            </button>

            <div className="card-deck" key={activeCategory}>
              {activeProjects.map((project, index) => {
                const isActive = index === safeIndex;
                const state = getCardState(index, safeIndex);
                return (
                  <div
                    key={project.name}
                    data-state={state}
                    className={`deck-card${isActive ? " is-active" : ""}`}
                  >
                    {project.image ? (
                      <img
                        className="deck-card__image"
                        src={project.image}
                        alt={`${project.name} preview`}
                      />
                    ) : (
                      <div
                        className={`project-visual project-visual--${project.art}`}
                        role="img"
                        aria-label={`Abstract visual treatment for ${project.name}`}
                      >
                        <span className="project-visual__orbit project-visual__orbit--one" />
                        <span className="project-visual__orbit project-visual__orbit--two" />
                        <span className="project-visual__core" />
                        <span className="project-visual__beam" />
                        <span className="project-visual__pixels" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </span>
                      </div>
                    )}

                    {!isActive && (
                      <button
                        type="button"
                        className="deck-card__peek-trigger"
                        aria-label={`View ${project.name}`}
                        onClick={() => onJumpToStep(index)}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="deck-nav-btn deck-nav-btn--next"
              aria-label="Next project"
              onClick={() => changeProject(1)}
            >
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          </div>

          {activeProject && (
            <div
              key={`${activeCategory}-${activeProject.name}`}
              id="project-panel"
              role="tabpanel"
              aria-live="polite"
              aria-label={`${activeProject.name}, ${activeProject.category}`}
              className="work-active-caption"
            >
              <div className="work-active-caption__main">
                <span className="work-active-caption__index">
                  {String(safeIndex + 1).padStart(2, "0")}
                </span>
                <h3>{activeProject.name}</h3>
                {activeProject.url ? (
                  <a
                    className="work-active-caption__link"
                    href={activeProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit live site <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="work-active-caption__link work-active-caption__link--btn"
                    onClick={() => onAskAboutProject(activeProject.name)}
                  >
                    Ask about this project <ArrowUpRight aria-hidden="true" size={15} />
                  </button>
                )}
              </div>
              <p>{activeProject.description}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
