"use client";

import { useId, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import styles from "./PrivacyFinale.module.css";

const FRAGMENTS = [
  { text: "01110000", x: -340, y: -132, rotate: -12 },
  { text: "{ private }", x: 302, y: -144, rotate: 8 },
  { text: "0x4B 0x45 0x59", x: -392, y: 12, rotate: 4 },
  { text: "access: you", x: 340, y: 18, rotate: -6 },
  { text: "01010010", x: -290, y: 148, rotate: -8 },
  { text: "••••••••", x: 295, y: 150, rotate: 12 },
  { text: "[ encrypted ]", x: -178, y: -232, rotate: 6 },
  { text: "11001001", x: 181, y: -234, rotate: -9 },
];

function CodeFragment({
  fragment,
  progress,
  index,
}: {
  fragment: (typeof FRAGMENTS)[number];
  progress: MotionValue<number>;
  index: number;
}) {
  const finish = 0.48 + index * 0.012;
  const x = useTransform(progress, [0.08, finish], [fragment.x, 0]);
  const y = useTransform(progress, [0.08, finish], [fragment.y, 0]);
  const rotate = useTransform(progress, [0.08, finish], [fragment.rotate, 0]);
  const opacity = useTransform(progress, [0, 0.12, finish - 0.07, finish], [0.35, 0.65, 0.3, 0]);
  const scale = useTransform(progress, [0.08, finish], [1, 0.2]);

  return (
    <motion.span className={styles.fragment} style={{ x, y, rotate, opacity, scale }}>
      {fragment.text}
    </motion.span>
  );
}

export function PrivacyFinale({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gradientId = useId().replace(/:/g, "");
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const shackleY = useTransform(scrollYProgress, [0.14, 0.55], [-62, 0]);
  const lockScale = useTransform(scrollYProgress, [0, 0.62], [1.3, 0.94]);
  const lockY = useTransform(scrollYProgress, [0, 0.62], [58, -8]);
  const lockRotate = useTransform(scrollYProgress, [0, 0.62], [-7, 0]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.2, 0.34], [1, 1, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0.38, 0.66], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.38, 0.66], [36, 0]);
  const detailOpacity = useTransform(scrollYProgress, [0.56, 0.78], [0, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.44, 0.65, 1], [0.2, 0.34, 0.65, 0.4]);
  const ringScale = useTransform(scrollYProgress, [0.49, 0.84], [0.55, 1.75]);
  const ringOpacity = useTransform(scrollYProgress, [0.49, 0.56, 0.84], [0, 0.42, 0]);
  const closedOpacity = useTransform(scrollYProgress, [0.52, 0.58], [0, 1]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0.75, 0.75, 0]);

  return (
    <div ref={sectionRef} className={styles.sequence} data-reduced-motion={reducedMotion}>
      <section className={styles.stage} aria-labelledby={`${gradientId}-heading`}>
        <motion.div
          className={styles.ambientGlow}
          aria-hidden="true"
          style={{ opacity: reducedMotion ? 0.4 : glowOpacity }}
        />
        <div className={styles.horizon} aria-hidden="true" />

        <motion.p
          className={styles.intro}
          aria-hidden="true"
          style={{ opacity: reducedMotion ? 0 : introOpacity }}
        >
          Some things<br />
          <span>should stay yours.</span>
        </motion.p>

        <motion.div
          className={styles.lockFrame}
          aria-hidden="true"
          style={{
            scale: reducedMotion ? 0.94 : lockScale,
            y: reducedMotion ? -8 : lockY,
            rotate: reducedMotion ? 0 : lockRotate,
          }}
        >
          {!reducedMotion && (
            <div className={styles.fragments}>
              {FRAGMENTS.map((fragment, index) => (
                <CodeFragment key={fragment.text} fragment={fragment} progress={scrollYProgress} index={index} />
              ))}
            </div>
          )}
          {!reducedMotion && (
            <motion.div className={styles.sealRing} style={{ opacity: ringOpacity, scale: ringScale }} />
          )}
          <svg className={styles.lock} viewBox="0 0 440 470" fill="none" focusable="false">
            <defs>
              <linearGradient id={`${gradientId}-steel`} x1="104" y1="72" x2="319" y2="252" gradientUnits="userSpaceOnUse">
                <stop stopColor="#343e38" />
                <stop offset=".17" stopColor="#d7e2d9" />
                <stop offset=".28" stopColor="#f5fff8" />
                <stop offset=".4" stopColor="#aab7ad" />
                <stop offset=".57" stopColor="#343f37" />
                <stop offset=".75" stopColor="#829087" />
                <stop offset=".88" stopColor="#e3f6e8" />
                <stop offset="1" stopColor="#76857a" />
              </linearGradient>
              <linearGradient id={`${gradientId}-body`} x1="104" y1="218" x2="342" y2="372" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f0f7f0" />
                <stop offset=".08" stopColor="#b8c5b9" />
                <stop offset=".19" stopColor="#617266" />
                <stop offset=".48" stopColor="#26332b" />
                <stop offset=".72" stopColor="#3c4c40" />
                <stop offset=".9" stopColor="#829387" />
                <stop offset="1" stopColor="#dce8dc" />
              </linearGradient>
              <linearGradient id={`${gradientId}-face`} x1="124" y1="207" x2="300" y2="384" gradientUnits="userSpaceOnUse">
                <stop stopColor="#9fac9f" />
                <stop offset=".28" stopColor="#6b7a6d" />
                <stop offset=".68" stopColor="#344539" />
                <stop offset="1" stopColor="#1d2c22" />
              </linearGradient>
              <linearGradient id={`${gradientId}-rim`} x1="97" y1="212" x2="329" y2="377" gradientUnits="userSpaceOnUse">
                <stop stopColor="#eaffec" />
                <stop offset=".4" stopColor="#a6c6b0" stopOpacity=".12" />
                <stop offset=".73" stopColor="#86a68f" stopOpacity=".15" />
                <stop offset="1" stopColor="#dbf5dc" stopOpacity=".75" />
              </linearGradient>
              <radialGradient id={`${gradientId}-reflection`} cx="0" cy="0" r="1" gradientTransform="translate(167 220) rotate(67) scale(151 184)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e5fbe8" stopOpacity=".22" />
                <stop offset="1" stopColor="#aeeec0" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${gradientId}-shadow`}>
                <stop stopColor="#4cce77" stopOpacity=".2" />
                <stop offset="1" stopColor="#4cce77" stopOpacity="0" />
              </radialGradient>
            </defs>

            <ellipse cx="220" cy="421" rx="166" ry="24" fill={`url(#${gradientId}-shadow)`} />
            <motion.g style={{ y: reducedMotion ? 0 : shackleY }}>
              <path d="M145 236V143a75 75 0 0 1 150 0v93" stroke="#07110b" strokeWidth="42" strokeLinecap="round" />
              <path d="M145 236V143a75 75 0 0 1 150 0v93" stroke={`url(#${gradientId}-steel)`} strokeWidth="33" strokeLinecap="round" />
              <path d="M135 197v-54a85 85 0 0 1 170 0v54" stroke="#e7ffed" strokeOpacity=".52" strokeWidth="1.3" />
              <path d="M156 217v-74a64 64 0 0 1 128 0v74" stroke="#0b2113" strokeOpacity=".7" strokeWidth="1.5" />
            </motion.g>

            <rect x="94" y="201" width="252" height="187" rx="44" fill={`url(#${gradientId}-body)`} />
            <rect x="103" y="204" width="232" height="176" rx="37" fill={`url(#${gradientId}-face)`} />
            <rect x="103" y="204" width="232" height="176" rx="37" fill={`url(#${gradientId}-reflection)`} />
            <rect x="96" y="202" width="248" height="184" rx="42" stroke={`url(#${gradientId}-rim)`} strokeWidth="1.5" />
            <path d="M127 214h185" stroke="#ddfbe3" strokeOpacity=".36" strokeWidth="1" />
            <path d="M125 368h190" stroke="#b0dbba" strokeOpacity=".08" strokeWidth="1" />

            <circle cx="220" cy="282" r="17" fill="#07110b" stroke="#afcbb5" strokeOpacity=".3" strokeWidth="1.5" />
            <path d="m214 292-5 28c-.4 3 1 5 4 5h14c3 0 4.4-2 4-5l-5-28" fill="#07110b" />
            <path d="m214 293-5 27c-.5 3 1.5 5 4 5h14" stroke="#bfddc2" strokeOpacity=".25" strokeWidth="1" />
            <motion.circle cx="220" cy="350" r="3" fill="#a3ff5f" style={{ opacity: reducedMotion ? 1 : closedOpacity }} />
          </svg>
        </motion.div>

        <div className={styles.statement}>
          <motion.h3
            id={`${gradientId}-heading`}
            className={styles.title}
            style={{ opacity: reducedMotion ? 1 : titleOpacity, y: reducedMotion ? 0 : titleY }}
          >
            Privacy <span>matters.</span>
          </motion.h3>
          <motion.p className={styles.description} style={{ opacity: reducedMotion ? 1 : detailOpacity }}>
            Understanding how systems break<br className={styles.desktopBreak} /> is part of learning how to protect them.
          </motion.p>
        </div>

        {!reducedMotion && (
          <motion.div className={styles.scrollCue} aria-hidden="true" style={{ opacity: cueOpacity }}>
            <span>Keep scrolling</span>
            <span className={styles.cueLine} />
          </motion.div>
        )}
      </section>
    </div>
  );
}
