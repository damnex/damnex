import { ArrowUpRight } from "lucide-react";

import { SectionLabel } from "@/components/ui/SectionLabel";

type ContactSectionProps = {
  onOpenContact: () => void;
};

export function ContactSection({ onOpenContact }: ContactSectionProps) {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-section__line contact-section__line--one" aria-hidden="true" />
      <div className="contact-section__line contact-section__line--two" aria-hidden="true" />
      <div className="container contact-section__inner">
        <SectionLabel number="08" label="Let’s create something" light />
        <div className="contact-section__content">
          <h2 id="contact-title">
            HAVE AN IDEA
            <br />
            <span>ON YOUR MIND?</span>
          </h2>
          <p>Let’s explore what we can create together.</p>
          <button type="button" className="button button--blue" onClick={onOpenContact}>
            Start a conversation <ArrowUpRight aria-hidden="true" size={18} />
          </button>
        </div>
        <span className="contact-section__signature">IDEAS DESERVE TO BE BUILT.</span>
      </div>
    </section>
  );
}
