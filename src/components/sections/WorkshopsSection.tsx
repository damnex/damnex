import { workshopPosts } from "@/data/studio";

export function WorkshopsSection() {
  return (
    <section
      className="workshops-section section-dark"
      id="workshops"
      aria-labelledby="workshops-title"
    >
      <div className="workshops-section__grid" aria-hidden="true" />
      <div className="workshops-section__glow" aria-hidden="true" />

      <div className="container workshops-section__inner">
        <header className="workshops-section__header">
          <p className="eyebrow eyebrow--light workshops-section__eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            <span className="workshops-section__tag">
              <span className="workshops-section__num">08 —</span> WORKSHOPS &amp; OUTREACH
            </span>
            <span className="workshops-section__sublabel">
              HANDS-ON LEARNING · REAL-WORLD IMPACT
            </span>
          </p>

          <div className="workshops-section__heading-row">
            <h2 className="display-heading display-heading--light" id="workshops-title">
              SHARING WHAT WE BUILD.
            </h2>
            <p className="workshops-section__lead">
              Practical, hands-on sessions that help students turn curiosity into working hardware,
              connected systems, and real prototypes.
            </p>
          </div>
        </header>

        <div className="workshops-grid">
          {workshopPosts.map((post) => (
            <article className="workshop-card" key={post.title}>
              <span className="workshop-card__meta">{post.meta}</span>
              <div className="workshop-card__frame">
                <iframe
                  className="workshop-card__embed"
                  src={post.embedUrl}
                  width={504}
                  height={626}
                  loading="lazy"
                  sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
                  allowFullScreen
                  title={post.title}
                />
              </div>
            </article>
          ))}
        </div>

        <div className="workshops-ticker">
          <p className="workshops-ticker__text">
            3+ WORKSHOPS DELIVERED · IOT · PROTOTYPING · ROBOTICS ·{" "}
            <a className="workshops-ticker__cta" href="#contact">
              INVITE US FOR A SESSION <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
