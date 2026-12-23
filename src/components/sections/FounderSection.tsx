import { ArrowUpRight } from "lucide-react";
import { useRef, type PointerEvent } from "react";

import founderPortrait from "@/assets/founder-portrait.jpg";

export function FounderSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = stageRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;

    node.style.setProperty("--tilt-x", `${(-yRatio * 10).toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${(xRatio * 12).toFixed(2)}deg`);
    node.style.setProperty("--shift-x", `${(xRatio * 12).toFixed(2)}px`);
    node.style.setProperty("--shift-y", `${(yRatio * 10).toFixed(2)}px`);
  };

  const handlePointerLeave = () => {
    const node = stageRef.current;
    if (!node) {
      return;
    }

    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--shift-x", "0px");
    node.style.setProperty("--shift-y", "0px");
  };

  return (
    <section
      className="founder-section section-dark"
      id="founder"
      aria-labelledby="founder-title"
    >
      <div className="container">
        <div className="founder-section__layout">
          <div
            ref={stageRef}
            className="founder-stage"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            aria-label="Founder spotlight for Dheenadhayalan M."
          >
            <div className="founder-stage__halo" aria-hidden="true" />
            <div className="founder-stage__orbit founder-stage__orbit--outer" aria-hidden="true" />
            <div className="founder-stage__orbit founder-stage__orbit--inner" aria-hidden="true" />
            <div className="founder-stage__backplate" aria-hidden="true">
              <span>DX // 07</span>
            </div>

            <div className="founder-portrait">
              <div className="founder-portrait__aperture">
                <img
                  className="founder-portrait__img"
                  src={founderPortrait}
                  alt="Dheenadhayalan M., Founder of DAMNEX"
                  loading="lazy"
                  decoding="async"
                />
                <span className="founder-portrait__sheen" aria-hidden="true" />
              </div>

              <svg
                className="founder-portrait__outline"
                viewBox="0 0 100 116"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon
                  points="10,0.6 99.4,0.6 99.4,105.4 89.4,115.4 0.6,115.4 0.6,10"
                  fill="none"
                  stroke="rgba(125, 211, 252, 0.55)"
                  strokeWidth="1.25"
                  vectorEffect="non-scaling-stroke"
                />
                <polyline
                  points="0.6,22 0.6,10 10,0.6 26,0.6"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  vectorEffect="non-scaling-stroke"
                />
                <polyline
                  points="99.4,92 99.4,105.4 89.4,115.4 74,115.4"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <a
                className="founder-portrait__more"
                href="https://dheenadhayalan.damnex.online/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="More — open Dheenadhayalan portfolio"
              >
                <span>More</span>
                <ArrowUpRight aria-hidden="true" size={11} />
              </a>
            </div>
          </div>

          <div className="founder-copy">
            <p className="eyebrow eyebrow--light">FOUNDER · DAMNEX</p>
            <h2 className="display-heading display-heading--light" id="founder-title">
              DHEENADHAYALAN M.
            </h2>
            <p className="founder-copy__body">
              Driven by curiosity for technology, R&amp;D, and creative expression, Dheenadhayalan
              founded DAMNEX to turn bold ideas into real-world digital experiences.
            </p>
            <div className="founder-focus">
              <span>FOCUS</span>
              <p>Technology · R&amp;D · Creative direction · Digital experiences</p>
            </div>
            <div className="founder-copy__footer">
              <blockquote>“Think beyond what exists. Build what could exist.”</blockquote>
              <a
                className="founder-linkedin"
                href="https://www.linkedin.com/in/dheenadhayalan-muruganantham/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="founder-linkedin__icon"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
