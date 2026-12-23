import dairyFusionImg from "@/assets/projects/dairyfusion.jpg";
import portfolioImg from "@/assets/projects/dheenadhayalan-portfolio.jpg";
import meenusImg from "@/assets/projects/meenus-beauty-parlour.jpg";
import spectra3dHubImg from "@/assets/projects/spectra-3d-hub.jpg";
import spectraScrollImg from "@/assets/projects/spectra-3d-scroll.jpg";
import spicaImg from "@/assets/projects/spica-lighting.jpg";

export type ProjectCategory = "branding" | "rnd";

export type Project = {
  name: string;
  category: string;
  description: string;
  art: string;
  image?: string | undefined;
  url?: string | undefined;
};

export type Discipline = {
  number: string;
  symbol: string;
  title: string;
  headline: string;
  description: string;
  capabilities: readonly string[];
};

export type ResearchHighlight = {
  name: string;
  code: string;
  motif: "dairy" | "sync" | "earth";
  projectIndex: number;
};

export type CreativeCapability = {
  number: string;
  title: string;
  description: string;
};

export type WorkshopPost = {
  meta: string;
  title: string;
  embedUrl: string;
};

export const projectGroups: Record<ProjectCategory, readonly Project[]> = {
  branding: [
    {
      name: "Spectra3DHub",
      category: "Branding & digital",
      description:
        "Precision 3D printing services platform turning custom prototypes and artistic prints into reality.",
      art: "spectra",
      image: spectra3dHubImg,
      url: "https://www.spectra-3d-hub.in/",
    },
    {
      name: "Meenus Beauty Parlour",
      category: "Branding & digital",
      description:
        "Warm, refined brand identity and modern digital presence crafted for bridal and personal care.",
      art: "meenus",
      image: meenusImg,
      url: "https://www.meenusbeautyparlour.online/",
    },
    {
      name: "Spica Lighting",
      category: "Branding & digital",
      description:
        "Architectural lighting solutions and premium switchgear showcase designed to elevate spaces.",
      art: "spica",
      image: spicaImg,
      url: "https://spica-lighting.vercel.app/",
    },
    {
      name: "Spectra 3D Scroll",
      category: "Branding & digital",
      description:
        "Interactive motion-driven 3D printing experience showcasing precision engineering and depth.",
      art: "scroll",
      image: spectraScrollImg,
      url: "https://spectra-3d-scroll.vercel.app/",
    },
    {
      name: "Dheenadhayalan Portfolio",
      category: "Branding & digital",
      description:
        "Personal developer and designer identity highlighting engineering, creative tools, and DAMNEX.",
      art: "portfolio",
      image: portfolioImg,
      url: "https://dheenadhayalan.damnex.online/",
    },
  ],
  rnd: [
    {
      name: "DairyFusion",
      category: "Research & development",
      description:
        "Intelligent dairy farm monitoring with RFID-powered tracking, real-time analytics, and insights.",
      art: "dairyfusion",
      image: dairyFusionImg,
      url: "https://dairyfusion.vercel.app/",
    },
    {
      name: "Syncronize",
      category: "Research & development",
      description:
        "Experimental synchronization architecture designed for resilient real-time coordination.",
      art: "syncronize",
    },
    {
      name: "EarthNerve",
      category: "Research & development",
      description:
        "Applied sensing and environmental intelligence prototype focused on real-world feedback.",
      art: "earthnerve",
    },
  ],
};

export const disciplines: readonly Discipline[] = [
  {
    number: "01",
    symbol: "⌘",
    title: "Technology",
    headline: "Technology that moves ideas forward.",
    description:
      "We develop digital solutions and explore technologies that help turn concepts into functional experiences.",
    capabilities: [
      "Web development",
      "Software development",
      "AI & intelligent systems",
      "IoT & connected systems",
      "Embedded systems",
      "Automation",
    ],
  },
  {
    number: "02",
    symbol: "↗",
    title: "Innovation",
    headline: "Exploring beyond the obvious.",
    description:
      "We experiment, research and develop ideas through independent projects and practical exploration.",
    capabilities: [
      "Research & development",
      "Prototyping",
      "Experimental systems",
      "Concept development",
      "Real-world problem solving",
    ],
  },
  {
    number: "03",
    symbol: "✳",
    title: "Creative",
    headline: "Giving ideas a distinct identity.",
    description:
      "We create visual identities and digital experiences that help brands communicate, connect and stand apart.",
    capabilities: [
      "Logo design",
      "Brand identity",
      "Social media management",
      "Creative design",
      "Digital experiences",
      "Visual communication",
    ],
  },
];

export const researchHighlights: readonly ResearchHighlight[] = [
  { name: "DairyFusion", code: "DF / 01", motif: "dairy", projectIndex: 0 },
  { name: "Syncronize", code: "SY / 02", motif: "sync", projectIndex: 1 },
  { name: "EarthNerve", code: "EN / 03", motif: "earth", projectIndex: 2 },
];

export const creativeCapabilities: readonly CreativeCapability[] = [
  {
    number: "01",
    title: "Logo design",
    description: "Creating distinctive visual identities.",
  },
  {
    number: "02",
    title: "Brand identity",
    description: "Building consistent visual languages.",
  },
  {
    number: "03",
    title: "Social media management",
    description: "Creating and managing brand communication across social platforms.",
  },
  {
    number: "04",
    title: "Digital creative",
    description: "Designing engaging digital experiences and visual content.",
  },
];

export const workshopPosts: readonly WorkshopPost[] = [
  {
    meta: "01 / 03 · IOT & EMBEDDED SYSTEMS",
    title: "DAMNEX Workshop Post 1",
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7478672892830896128?collapsed=1",
  },
  {
    meta: "02 / 03 · PROTOTYPING & MAKING",
    title: "DAMNEX Workshop Post 2",
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7538248846771003392?collapsed=1",
  },
  {
    meta: "03 / 03 · ROBOTICS & AUTOMATION",
    title: "DAMNEX Workshop Post 3",
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7541441356125224960?collapsed=1",
  },
];

export const navLinks = [
  { href: "#work", label: "Work", num: "01" },
  { href: "#what-we-do", label: "What we do", num: "02" },
  { href: "#about", label: "About", num: "03" },
] as const;

export const STUDIO_WHATSAPP_NUMBER = "919042492190";

export function buildWhatsAppQuoteUrl({
  name,
  topic,
  message,
  email,
}: {
  name: string;
  topic: string;
  message: string;
  email?: string;
}): string {
  const lines = [
    "Hi DAMNEX! I would like to request a quote.",
    `Name: ${name.trim()}`,
    `Focus: ${topic}`,
    ...(email?.trim() ? [`Email: ${email.trim()}`] : []),
    `Details: ${message.trim()}`,
  ];
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
