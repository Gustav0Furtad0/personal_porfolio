import React from "react";
import { useLenis } from "./hooks/useLenis";
import { NoiseOverlay } from "./components/NoiseOverlay";
import { MouseGlowOverlay } from "./components/MouseGlowOverlay";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./sections/HeroSection";
import { IntroSection } from "./sections/IntroSection";
import { JourneySection } from "./sections/JourneySection";
import { WhatIBuildSection } from "./sections/WhatIBuildSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { TechSection } from "./sections/TechSection";
import { ContactSection } from "./sections/ContactSection";

export const App: React.FC = () => {
  // Initialize Lenis smooth scroll and GSAP integration
  useLenis();

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Interactive Mouse Glow Background Flare */}
      <MouseGlowOverlay />

      {/* Subtle Noise Texture for Editorial Look */}
      <NoiseOverlay />

      {/* Persistent Navigation Bar */}
      <Navbar />

      {/* Narrative Scenes */}
      <main className="relative">
        {/* Scene 1: Identity */}
        <HeroSection />

        {/* Scene 2: Introduction Statement */}
        <IntroSection />

        {/* Scene 3: Journey & Career Evolution */}
        <JourneySection />

        {/* Scene 4: What I Build */}
        <WhatIBuildSection />

        {/* Scene 5: Projects & Systems Showcase */}
        <ProjectsSection />

        {/* Scene 6: Technologies & Tooling */}
        <TechSection />

        {/* Scene 7: Contact & Outro */}
        <ContactSection />
      </main>
    </div>
  );
};

export default App;
