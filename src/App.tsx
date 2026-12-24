import { useEffect, useState } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { DisciplinesSection } from "@/components/sections/DisciplinesSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { LegalPage } from "@/components/sections/LegalPage";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { WorkshopsSection } from "@/components/sections/WorkshopsSection";
import { ContactDialog } from "@/components/ui/ContactDialog";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { LegalDialog } from "@/components/ui/LegalDialog";
import { resolveLegalRoute, type LegalDoc } from "@/data/legal";
import type { ProjectCategory } from "@/data/studio";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

function StudioHome() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("branding");
  const [activeIndex, setActiveIndex] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDoc | null>(null);

  const { scrollToWorkStep, isProgrammaticScroll } = useSmoothScroll({
    locked: contactOpen || menuOpen || legalDoc !== null,
  });

  const handleSelectCategory = (category: ProjectCategory) => {
    setActiveCategory(category);
    setActiveIndex(0);
    scrollToWorkStep(0);
  };

  const handleJumpToWorkStep = (index: number) => {
    setActiveIndex(index);
    scrollToWorkStep(index);
  };

  const handleSelectProject = (category: ProjectCategory, index: number) => {
    setActiveCategory(category);
    setActiveIndex(index);
    window.requestAnimationFrame(() => scrollToWorkStep(index));
  };

  const handleOpenContact = (topic?: string) => {
    setContactTopic(topic);
    setContactOpen(true);
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        onOpenContact={handleOpenContact}
      />

      <main id="main-content">
        <HeroSection onOpenContact={() => handleOpenContact()} />
        <IntroSection />
        <DisciplinesSection />
        <WorkSection
          activeCategory={activeCategory}
          activeIndex={activeIndex}
          onSelectCategory={handleSelectCategory}
          onSelectIndex={setActiveIndex}
          onJumpToStep={handleJumpToWorkStep}
          isProgrammaticScroll={isProgrammaticScroll}
          onAskAboutProject={handleOpenContact}
        />
        <ResearchSection
          onSelectResearchProject={(index) => handleSelectProject("rnd", index)}
        />
        <CapabilitiesSection
          onSelectCreativeProject={(index) => handleSelectProject("branding", index)}
        />
        <AboutSection />
        <FounderSection />
        <WorkshopsSection />
        <ContactSection onOpenContact={() => handleOpenContact()} />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <ContactDialog
        open={contactOpen}
        initialTopic={contactTopic}
        onClose={() => setContactOpen(false)}
      />

      <LegalDialog doc={legalDoc} onClose={() => setLegalDoc(null)} />

      <CustomCursor />
    </div>
  );
}

export function App() {
  const [legalRoute, setLegalRoute] = useState<LegalDoc | null>(() =>
    resolveLegalRoute(window.location.pathname),
  );

  useEffect(() => {
    const syncRoute = () => setLegalRoute(resolveLegalRoute(window.location.pathname));
    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  if (legalRoute) {
    return (
      <div className="site-shell">
        <LegalPage doc={legalRoute} />
        <CustomCursor />
      </div>
    );
  }

  return <StudioHome />;
}
