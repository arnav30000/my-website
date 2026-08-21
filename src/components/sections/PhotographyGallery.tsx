"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { revealItem } from "@/components/ui/AnimatedSection";
import { photographyPhotos } from "@/data/interests";
import { usePrefersReducedMotion } from "@/lib/hooks";

/** The one photography gallery — real shots, rendered via next/image. */
export function PhotographyGallery() {
  const reduced = usePrefersReducedMotion();
  const [flash, setFlash] = useState(false);

  return (
    <motion.div
      className="relative grid grid-cols-2 gap-3 sm:grid-cols-3"
      onViewportEnter={() => {
        if (reduced) return;
        setFlash(true);
        setTimeout(() => setFlash(false), 220);
      }}
      viewport={{ once: true }}
    >
      {photographyPhotos.map((photo, i) => (
        <motion.figure
          key={photo.id}
          initial={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, duration: 0.6 }}
          className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-gradient-to-br from-white/[0.05] to-transparent"
        >
          <Image
            src={photo.src}
            alt={photo.title}
            fill
            sizes="(max-width: 640px) 50vw, 33vw"
            quality={70}
            loading="lazy"
            className="object-cover"
          />
          <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-neon-cyan/60 opacity-0 transition-opacity group-hover:opacity-100" />
          <span className="absolute right-2 top-2 h-3 w-3 border-r border-t border-neon-cyan/60 opacity-0 transition-opacity group-hover:opacity-100" />
          <span className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-neon-cyan/60 opacity-0 transition-opacity group-hover:opacity-100" />
          <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-neon-cyan/60 opacity-0 transition-opacity group-hover:opacity-100" />
          <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-void/80 p-2 backdrop-blur-sm transition-transform group-hover:translate-y-0">
            <p className="text-xs text-ink">{photo.title}</p>
          </figcaption>
        </motion.figure>
      ))}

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
  );
}
