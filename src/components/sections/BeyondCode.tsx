"use client";

import { motion } from "framer-motion";
import { AnimatedSection, revealItem } from "@/components/ui/AnimatedSection";
import { GlowCard } from "@/components/ui/GlowCard";
import { beyondCodeCategories, beyondCodeIntro, creativeIdentity } from "@/data/interests";
import { BeyondCategoryGallery } from "./BeyondCategoryGallery";

/**
 * Beyond Code — the creative layer. Content comes solely from interests.ts.
 * Composes the creative-identity cards (interests mapped to SWE-relevant
 * qualities) plus one gallery per interest — astrophotography, wildlife,
 * drone, basketball and travel.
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
        {beyondCodeCategories.map((category) => (
          <BeyondCategoryGallery key={category.id} category={category} />
        ))}
      </div>
    </AnimatedSection>
  );
}
