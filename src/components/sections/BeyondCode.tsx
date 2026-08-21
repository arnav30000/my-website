"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { AnimatedSection, revealItem } from "@/components/ui/AnimatedSection";
import { GlowCard } from "@/components/ui/GlowCard";
import { beyondCodeIntro, creativeIdentity, droneBlurb, photographyBlurb } from "@/data/interests";
import { DroneReel } from "./DroneReel";
import { FocusLockHeader } from "./FocusLockHeader";
import { PhotographyGallery } from "./PhotographyGallery";

// WebGL, client-only, purely decorative — never part of the initial bundle.
const DroneHoverScene = dynamic(
  () => import("./DroneHoverScene").then((m) => m.DroneHoverScene),
  { ssr: false, loading: () => null }
);

/**
 * Beyond Code — the creative layer. Content comes solely from interests.ts.
 * Composes the creative-identity cards (interests mapped to SWE-relevant
 * qualities), a photography gallery, and a drone footage reel.
 */
export function BeyondCodeSection() {
  return (
    <AnimatedSection
      id="beyond"
      eyebrow="Beyond Code"
      title={
        <>
          The human <span className="text-gradient">behind the commits</span>
        </>
      }
      subtitle={beyondCodeIntro}
    >
      {/* creative identity cards */}
      <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {creativeIdentity.map((c) => (
          <motion.div key={c.interest} variants={revealItem} className="h-full">
            <GlowCard className="h-full p-5">
              <p className="text-base font-bold text-ink">{c.interest}</p>
              <p className="mono mt-1 text-[11px] uppercase tracking-wide text-neon-cyan">
                {c.quality}
              </p>
              <p className="mt-3 text-sm text-muted">{c.detail}</p>
            </GlowCard>
          </motion.div>
        ))}
      </div>

      <div className="space-y-16">
        <motion.div variants={revealItem} id="beyond-photography" className="scrim-plate scroll-mt-24">
          <FocusLockHeader label="Photography" />
          <p className="mb-6 max-w-2xl text-sm text-muted">{photographyBlurb}</p>
          <PhotographyGallery />
        </motion.div>

        <motion.div variants={revealItem} id="beyond-drone" className="scrim-plate scroll-mt-24">
          {/* A dedicated, unobstructed strip for the hovering drone — inside
              the video grid itself there's only a few px of gap between
              cards, nowhere near enough room for it to actually read. */}
          <div className="relative -mt-6 mb-2 hidden h-44 lg:block">
            <DroneHoverScene />
          </div>
          <FocusLockHeader label="Drone Footage" />
          <p className="mb-6 max-w-2xl text-sm text-muted">{droneBlurb}</p>
          <DroneReel />
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
