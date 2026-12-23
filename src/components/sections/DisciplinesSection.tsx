import { SectionLabel } from "@/components/ui/SectionLabel";
import { disciplines } from "@/data/studio";

export function DisciplinesSection() {
  return (
    <section
      className="disciplines-section section-dark"
      id="what-we-do"
      aria-labelledby="disciplines-title"
    >
      <div className="container">
        <SectionLabel number="02" label="What we do" light />
        <div className="section-heading-row">
          <h2 className="display-heading display-heading--light" id="disciplines-title">
            THREE DISCIPLINES.
            <br />
            <span>ONE CREATIVE MINDSET.</span>
          </h2>
          <p className="section-heading-row__aside">
            Different ways of thinking.
            <br />
            One place to bring them together.
          </p>
        </div>

        <div className="discipline-grid">
          {disciplines.map((discipline) => (
            <article className="discipline" key={discipline.number}>
              <div className="discipline__topline">
                <span>{discipline.number} / 03</span>
                <span className="discipline__symbol" aria-hidden="true">
                  {discipline.symbol}
                </span>
              </div>
              <p className="discipline__name">{discipline.title}</p>
              <h3>{discipline.headline}</h3>
              <p className="discipline__description">{discipline.description}</p>
              <ul>
                {discipline.capabilities.map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
