import { ArrowUpRight, Check, Copy, MessageCircle, X } from "lucide-react";
import { useEffect, useId, useState, type FormEvent } from "react";

import { buildWhatsAppQuoteUrl } from "@/data/studio";

type ContactDialogProps = {
  open: boolean;
  initialTopic?: string | undefined;
  onClose: () => void;
};

const TOPIC_OPTIONS = [
  "General Studio Inquiry",
  "Technology & Software",
  "Independent R&D Collaboration",
  "Branding & Digital Experience",
] as const;

export function ContactDialog({ open, initialTopic, onClose }: ContactDialogProps) {
  const titleId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPIC_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setTopic(initialTopic ? `Project inquiry: ${initialTopic}` : TOPIC_OPTIONS[0]);
    setSubmittedUrl(null);
    setCopied(false);
    setError(null);
  }, [open, initialTopic]);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please enter your name and brief project details.");
      return;
    }
    setError(null);
    const waUrl = buildWhatsAppQuoteUrl({ name, topic, message, email });
    setSubmittedUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    const summary = `DAMNEX Quote Request\nName: ${name.trim()}\nFocus: ${topic}${
      email.trim() ? `\nEmail: ${email.trim()}` : ""
    }\nDetails: ${message.trim()}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSubmittedUrl(null);
    setCopied(false);
    setError(null);
  };

  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="contact-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="contact-dialog__header">
          <div>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" /> WHATSAPP QUOTE · DAMNEX
            </p>
            <h2 id={titleId}>Get a quote on WhatsApp</h2>
          </div>
          <button
            type="button"
            className="contact-dialog__close"
            onClick={onClose}
            aria-label="Close inquiry dialog"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        {submittedUrl ? (
          <div className="contact-dialog__success">
            <div className="contact-dialog__badge">
              <Check aria-hidden="true" size={20} />
            </div>
            <h3>Quote ready for {name.trim()}</h3>
            <p>
              Opening WhatsApp with your <strong>{topic}</strong> details. If it didn’t open
              automatically, click below.
            </p>
            <div className="contact-dialog__summary">
              <span>{topic}</span>
              <p>{message.trim()}</p>
            </div>
            <div className="contact-dialog__actions">
              <a
                className="button button--blue"
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" size={16} /> Open WhatsApp{" "}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <button type="button" className="button button--outline" onClick={handleCopySummary}>
                {copied ? "Copied brief" : "Copy brief"}{" "}
                {copied ? (
                  <Check aria-hidden="true" size={16} />
                ) : (
                  <Copy aria-hidden="true" size={16} />
                )}
              </button>
              <button type="button" className="button button--outline" onClick={handleReset}>
                New quote
              </button>
            </div>
          </div>
        ) : (
          <form className="contact-dialog__form" onSubmit={handleSubmit} noValidate>
            <div className="contact-dialog__row">
              <label className="field">
                <span>Your name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Alex Mercer"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </label>
              <label className="field">
                <span>Email (optional)</span>
                <input
                  type="email"
                  name="email"
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
            </div>

            <label className="field">
              <span>Focus area</span>
              <select value={topic} onChange={(event) => setTopic(event.target.value)}>
                {initialTopic && (
                  <option value={`Project inquiry: ${initialTopic}`}>
                    Project inquiry: {initialTopic}
                  </option>
                )}
                {TOPIC_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Project details</span>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your idea, timeline, or requirements..."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
              />
            </label>

            {error && (
              <p className="contact-dialog__error" role="alert">
                {error}
              </p>
            )}

            <div className="contact-dialog__actions">
              <button type="submit" className="button button--blue">
                <MessageCircle aria-hidden="true" size={16} /> Get Quote on WhatsApp{" "}
                <ArrowUpRight aria-hidden="true" size={16} />
              </button>
              <button type="button" className="button button--outline" onClick={onClose}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
