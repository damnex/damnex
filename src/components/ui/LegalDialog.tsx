import { X } from "lucide-react";
import { useEffect, useId } from "react";

export type LegalDoc = "privacy" | "terms";

type LegalDialogProps = {
  doc: LegalDoc | null;
  onClose: () => void;
};

const LEGAL_COPY: Record<
  LegalDoc,
  {
    eyebrow: string;
    title: string;
    updated: string;
    sections: readonly { heading: string; body: string }[];
  }
> = {
  privacy: {
    eyebrow: "LEGAL · PRIVACY",
    title: "Privacy Policy",
    updated: "Last updated: 2026",
    sections: [
      {
        heading: "Information we collect",
        body: "When you reach out via our inquiry form or email damnex.tech@gmail.com, we only receive the name, email address, project focus, and message details you choose to share.",
      },
      {
        heading: "How we use your details",
        body: "Your contact details are used solely to respond to project inquiries, prepare proposals, and collaborate on requested work. We never sell or rent your information to third parties.",
      },
      {
        heading: "Third-party embeds",
        body: "This website includes external embeds (such as LinkedIn workshop posts) and opens WhatsApp when you submit a quote request. Those services apply their own privacy policies.",
      },
      {
        heading: "Contact",
        body: "For any privacy questions or data removal requests, email damnex.tech@gmail.com (Damnex, Tiruchirappalli, Tamil Nadu, India).",
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL · TERMS",
    title: "Terms of Service",
    updated: "Last updated: 2026",
    sections: [
      {
        heading: "Website use",
        body: "This site showcases creative technology, R&D, workshops, and digital studio work by Damnex. You may browse and share public links for lawful, non-commercial reference.",
      },
      {
        heading: "Intellectual property",
        body: "All branding, logos, visuals, copy, and project presentations displayed on this site belong to Damnex or their respective clients and may not be redistributed without permission.",
      },
      {
        heading: "Project engagements",
        body: "Submitting an inquiry through this site or via WhatsApp does not create a binding contract; timelines, deliverables, and pricing are confirmed separately in writing.",
      },
      {
        heading: "Contact",
        body: "Questions regarding these terms may be sent to damnex.tech@gmail.com (Damnex, Tiruchirappalli, Tamil Nadu, India).",
      },
    ],
  },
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
