"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { SmoothScroll } from "@/lib/SmoothScroll";
import { LoadingScreen } from "./LoadingScreen";
import { Navbar } from "./Navbar";
import { CommandPalette } from "./CommandPalette";
import { ActionRail } from "./ActionRail";
import { AmbientBackground } from "./AmbientBackground";
import { Footer } from "./Footer";
import { CustomCursor } from "./ui/CustomCursor";
import { CameraMode } from "./camera/CameraMode";
import { useCameraMode } from "@/hooks/useCameraMode";

import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { SkillsSection } from "./sections/SkillsSection";
import { ProjectsSection } from "./sections/Projects";
import { HackathonsSection } from "./sections/HackathonsSection";
import { ProofSection } from "./sections/ProofOfWork";
import { ExperienceSection } from "./sections/ExperienceTimeline";
import { ResumeSection } from "./sections/ResumeIntelligencePanel";
import { RoutesSection } from "./sections/RoutesSection";
import { BeyondCodeSection } from "./sections/BeyondCode";
import { IdentitySection } from "./sections/IdentitySection";
import { ContactSection } from "./sections/ContactLaunch";

// Lazy-load the WebGL scene (client-only) so it never blocks first paint or SSR.
const SceneController = dynamic(
  () => import("@/components/scene/SceneController").then((m) => m.SceneController),
  { ssr: false, loading: () => null }
);

/**
 * Top-level client orchestrator: providers, global chrome (loading screen,
 * navbar, palette, cursor, action rail, persistent 3D scene) and the
 * ordered section stack that tells the one continuous genome story.
 */
export function UniverseApp() {
  const [ready, setReady] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const cameraMode = useCameraMode();

  const togglePalette = useCallback(() => setPaletteOpen((v) => !v), []);

  // Global Cmd/Ctrl+K listener.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        togglePalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePalette]);

  return (
    <>
      {/* Global deep-space backdrop, behind the scene and all content */}
      <div className="pointer-events-none fixed inset-0 -z-50 bg-[radial-gradient(120%_120%_at_50%_-10%,#0b1226_0%,#070b14_45%,#03050a_100%)]" />
      <div className="grain-overlay pointer-events-none fixed inset-0 -z-20" aria-hidden />
      <AmbientBackground />

      <SceneController ready={ready} />

      <LoadingScreen onDone={() => setReady(true)} />
      <CustomCursor />
      <CameraMode {...cameraMode} />
      <SmoothScroll>
        <Navbar onOpenPalette={() => setPaletteOpen(true)} cameraMode={cameraMode} />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        <ActionRail />

        <main className={ready ? "" : "pointer-events-none"}>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <HackathonsSection />
          <ProofSection />
          <ExperienceSection />
          <ResumeSection />
          <RoutesSection />
          <BeyondCodeSection />
          <IdentitySection />
          <ContactSection />
        </main>

        <Footer />
      </SmoothScroll>
    </>
  );
}
