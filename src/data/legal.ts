export type LegalDoc = "privacy" | "terms";

export type LegalDocument = {
  eyebrow: string;
  title: string;
  metaTitle: string;
  updated: string;
  intro: string;
  sections: readonly { heading: string; body: string }[];
};

export const LEGAL_BUSINESS = {
  name: "Damnex",
  location: "Tiruchirappalli, Tamil Nadu, India",
  email: "damnex.tech@gmail.com",
  domain: "damnex.online",
} as const;

export const LEGAL_COPY: Record<LegalDoc, LegalDocument> = {
  privacy: {
    eyebrow: "LEGAL · PRIVACY",
    title: "Privacy Policy",
    metaTitle: "Privacy Policy — DAMNEX",
    updated: "Effective: 2026",
    intro:
      "Damnex (Tiruchirappalli, Tamil Nadu, India) respects your privacy across damnex.online.",
    sections: [
      {
        heading: "Information we collect",
        body: "When you reach out via our inquiry form, WhatsApp quote flow, or email damnex.tech@gmail.com, we only receive the contact details and project notes you choose to submit.",
      },
      {
        heading: "How we use your details",
        body: "We only use submitted contact details to respond to your inquiries and discuss requested work. We do not sell or rent user data to third parties.",
      },
      {
        heading: "Third-party embeds",
        body: "This website embeds external LinkedIn workshop posts and opens WhatsApp when you initiate a quote. Those services apply their own privacy policies.",
      },
      {
        heading: "Privacy requests",
        body: "For any privacy questions, updates, or data deletion requests, contact Damnex at damnex.tech@gmail.com.",
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL · TERMS",
    title: "Terms of Service",
    metaTitle: "Terms of Service — DAMNEX",
    updated: "Effective: 2026",
    intro:
      "These terms govern general use of damnex.online, operated by Damnex in Tiruchirappalli, Tamil Nadu, India.",
    sections: [
      {
        heading: "General use of damnex.online",
        body: "You may browse damnex.online and view our studio portfolio, R&D work, and workshops for lawful informational and business inquiry purposes.",
      },
      {
        heading: "Intellectual property",
        body: "All Damnex branding, logos, visual assets, source materials, and project showcases on damnex.online remain the intellectual property of Damnex or their respective owners and may not be copied or redistributed without permission.",
      },
      {
        heading: "Inquiries & engagements",
        body: "Messages or quote requests submitted through damnex.online do not form a binding contract; project scope, timelines, and pricing are agreed separately in writing.",
      },
      {
        heading: "Contact",
        body: "For questions about these terms, reach Damnex (Tiruchirappalli, Tamil Nadu, India) at damnex.tech@gmail.com.",
      },
    ],
  },
};

export function resolveLegalRoute(pathname: string): LegalDoc | null {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (normalized === "/privacy") return "privacy";
  if (normalized === "/terms") return "terms";
  return null;
}
