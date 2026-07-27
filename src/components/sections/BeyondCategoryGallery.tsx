"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { revealItem } from "@/components/ui/AnimatedSection";
import type { BeyondCodeCategory } from "@/data/interests";
import { usePrefersReducedMotion } from "@/lib/hooks";

/**
 * One interest, rendered as a small "focus lock" header plus a photo grid.
 * Real images render via next/image the moment `src` is set in
 * interests.ts; until then each tile is an intentional empty state naming
 * the exact filename expected in /public/photos (see the README there).
 */
export function BeyondCategoryGallery({ category }: { category: BeyondCodeCategory }) {
  const reduced = usePrefersReducedMotion();
  const [flash, setFlash] = useState(false);

  return (
    <motion.div variants={revealItem} id={`beyond-${category.id}`} className="scroll-mt-24">
      <div className="mb-6 flex items-center gap-4">
        <div className="relative h-10 w-10 shrink-0">
          <span className="absolute inset-0 rounded-full border border-neon-cyan/50" />
          <span
            className="absolute inset-1 rounded-full border border-dashed border-neon-cyan/30"
            style={{ animation: reduced ? undefined : "spin-slow 14s linear infinite" }}
          />
          <span className="absolute inset-[34%] rounded-full bg-neon-cyan/70" />
        </div>
        <div>
          <h3 className="text-lg font-bold">{category.label}</h3>
          <p className="mono text-xs text-neon-cyan">FOCUS LOCKED</p>
        </div>
      </div>

      <p className="mb-6 max-w-2xl text-sm text-muted">{category.blurb}</p>

      <motion.div
        className="relative grid grid-cols-2 gap-3 sm:grid-cols-3"
        onViewportEnter={() => {
          if (reduced) return;
          setFlash(true);
          setTimeout(() => setFlash(false), 220);
        }}
        viewport={{ once: true }}
      >
        {category.photos.map((photo, i) => {
          const expectedFile = `/photos/${category.filePrefix}-${String(i + 1).padStart(2, "0")}.webp`;
          return (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-gradient-to-br from-white/[0.05] to-transparent"
            >
              {photo.src ? (
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-grid-faint bg-[size:22px_22px] px-2 text-center">
                  <span className="mono text-[10px] text-muted">Awaiting image</span>
                  <span className="mono text-[9px] text-muted/70">{expectedFile}</span>
                </div>
              )}
              <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-neon-cyan/60 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute right-2 top-2 h-3 w-3 border-r border-t border-neon-cyan/60 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-neon-cyan/60 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-neon-cyan/60 opacity-0 transition-opacity group-hover:opacity-100" />
              {photo.src && (
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-void/80 p-2 backdrop-blur-sm transition-transform group-hover:translate-y-0">
                  <p className="text-xs text-ink">{photo.title}</p>
                  <p className="mono text-[10px] text-neon-cyan">{photo.meta}</p>
                </figcaption>
              )}
            </motion.figure>
          );
        })}

        {flash && (
          <motion.span
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none absolute inset-0 z-10 rounded-xl bg-white"
            aria-hidden
          />
        )}
      </motion.div>
    </motion.div>
  );
}
