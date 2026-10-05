"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { competitions } from "@/data/resume";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { MatrixRain } from "./hackathons/MatrixRain";
import { CipherChallenge } from "./hackathons/CipherChallenge";
import { PrivacyFinale } from "./hackathons/PrivacyFinale";
import styles from "./hackathons/Hackathons.module.css";

export function HackathonsSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <section id="hackathons" aria-labelledby="hackathons-title" className={styles.section}>
      <div ref={stageRef} className={styles.rainStage}>
        <MatrixRain stageRef={stageRef} paused={paused} reducedMotion={reducedMotion} />
        <div className={styles.content}>
          <header className={styles.intro}>
            <button
              type="button"
              className={styles.motionControl}
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Resume code rain" : "Pause code rain"}
              aria-pressed={paused}
              hidden={reducedMotion}
            >
              <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>
              {paused ? "Resume" : "Pause"}
            </button>
            <motion.div
              initial={{ opacity: 0, y: reducedMotion ? 0 : 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reducedMotion ? 0 : 0.9 }}
            >
              <p className={styles.eyebrow}>2026 / Outside the classroom</p>
              <h2 id="hackathons-title" className={styles.title}>Hackathons<br /><span>&amp; CTFs.</span></h2>
              <p className={styles.introText}>
                Programming under pressure. Taking unfamiliar systems apart.{" "}<br className="hidden sm:block" />
                Learning something new with every challenge.
              </p>
              <a href="#competition-results" className={styles.exploreLink} onClick={(event) => {
                event.preventDefault();
                const target = document.getElementById("competition-results");
                if (target) {
                  if (window.__lenis) window.__lenis.scrollTo(target, { offset: -96 });
                  else target.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
                }
              }}>
                My competition experience <span aria-hidden="true">↓</span>
              </a>
            </motion.div>
          </header>

          <div id="competition-results" className={styles.experience}>
            <div className={styles.experienceHeader}>
              <h3>In the field.</h3>
              <span>{competitions.length} capture-the-flag competitions.</span>
            </div>
            {competitions.map((competition, index) => (
              <motion.article
                key={competition.id}
                className={styles.competition}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 38 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                aria-labelledby={`competition-${competition.id}`}
              >
                <div className={styles.competitionIndex} aria-hidden="true">0{index + 1}</div>
                <div className={styles.competitionCopy}>
                  <p className={styles.team}>{competition.year}{competition.team && <><span>/</span>Team {competition.team}</>}</p>
                  <h4 id={`competition-${competition.id}`}>{competition.name}</h4>
                  <p className={styles.description}>{competition.description}</p>
                  <p className={styles.skills}>{competition.skills.join(" / ")}</p>
                </div>
                <div className={styles.competitionResult}>
                  {competition.rankSuffix ? (
                    <>
                      <p className={styles.rank}>{competition.rank}<span>{competition.rankSuffix}</span></p>
                      <p className={styles.rankLabel}>{competition.result}</p>
                      <p className={styles.rankContext}>{competition.context}</p>
                      {competition.score && <p className={styles.rankScore}>{competition.score}</p>}
                    </>
                  ) : (
                    <>
                      <span className={styles.algorithmMark} aria-hidden="true">&#123; &#125;</span>
                      <p className={styles.rankLabel}>Against the clock</p>
                      <p className={styles.rankContext}>Algorithms &amp; teamwork</p>
                    </>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          <div className={styles.challengeWrap}>
            <CipherChallenge reducedMotion={reducedMotion} />
          </div>
        </div>
      </div>
      <PrivacyFinale reducedMotion={reducedMotion} />
    </section>
  );
}
