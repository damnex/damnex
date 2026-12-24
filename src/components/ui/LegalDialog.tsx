import { X } from "lucide-react";
import { useEffect, useId } from "react";

import { LEGAL_COPY, type LegalDoc } from "@/data/legal";

export type { LegalDoc } from "@/data/legal";

type LegalDialogProps = {
  doc: LegalDoc | null;
  onClose: () => void;
};

export function LegalDialog({ doc, onClose }: LegalDialogProps) {
  const titleId = useId();

  useEffect(() => {
    if (!doc) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const content = LEGAL_COPY[doc];

  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="contact-dialog legal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="contact-dialog__header">
          <div>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" aria-hidden="true" />
              {content.eyebrow}
            </p>
            <h2 id={titleId}>{content.title}</h2>
          </div>
          <button
            className="contact-dialog__close"
            type="button"
            aria-label={`Close ${content.title}`}
            onClick={onClose}
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <div className="legal-dialog__body">
          <p className="legal-dialog__meta">{content.updated}</p>
          {content.sections.map((section) => (
            <div className="legal-dialog__item" key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
