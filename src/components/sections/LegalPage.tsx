import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";

import damnexLogo from "@/assets/damnex-logo.png";
import { LEGAL_BUSINESS, LEGAL_COPY, type LegalDoc } from "@/data/legal";

type LegalPageProps = {
  doc: LegalDoc;
};

export function LegalPage({ doc }: LegalPageProps) {
  const content = LEGAL_COPY[doc];

  useEffect(() => {
    const previousTitle = document.title;
    document.title = content.metaTitle;
    return () => {
      document.title = previousTitle;
    };
  }, [content.metaTitle]);

  return (
    <div className="legal-page">
      <div className="legal-page__grid" aria-hidden="true" />
      <div className="legal-page__glow" aria-hidden="true" />

      <main className="container legal-page__container" id="main-content">
        <div className="legal-page__topbar">
          <a className="brand-lockup" href="/" aria-label="DAMNEX home">
            <span className="brand-lockup__mark">
              <img src={damnexLogo} alt="" />
            </span>
            <span className="brand-lockup__name">DAMNEX</span>
          </a>

          <a className="legal-page__back" href="/">
            <ArrowLeft aria-hidden="true" size={15} />
            <span>Back to Home</span>
          </a>
        </div>

        <article className="legal-page__card">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" aria-hidden="true" />
            {content.eyebrow}
          </p>
          <h1 className="legal-page__title">{content.title}</h1>
          <p className="legal-page__intro">{content.intro}</p>
          <p className="legal-dialog__meta">{content.updated}</p>

          <div className="legal-page__sections">
            {content.sections.map((section) => (
              <section className="legal-dialog__item" key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>

          <footer className="legal-page__footer">
            <span>
              {LEGAL_BUSINESS.name} · {LEGAL_BUSINESS.location}
            </span>
            <a href={`mailto:${LEGAL_BUSINESS.email}`}>{LEGAL_BUSINESS.email}</a>
          </footer>
        </article>
      </main>
    </div>
  );
}
