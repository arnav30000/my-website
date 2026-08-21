"use client";

import { motion } from "framer-motion";
import { AnimatedSection, revealItem } from "@/components/ui/AnimatedSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MiniTerminal } from "@/components/MiniTerminal";
import { profile, social } from "@/data/resume";
import { telHref } from "@/lib/utils";

interface Channel {
  label: string;
  value: string;
  href: string;
}

const CHANNELS: Channel[] = [
  { label: "Email", value: social.email, href: `mailto:${social.email}` },
  { label: "LinkedIn", value: "in/arnav-bhushan", href: social.linkedin },
  { label: "Phone", value: social.phone, href: telHref(social.phone) },
  // GitHub is intentionally omitted — social.github is null until a real
  // profile URL replaces the generic https://github.com/ placeholder.
  ...(social.github ? [{ label: "GitHub", value: social.github, href: social.github }] : []),
];

/**
 * Contact — the final "launch panel". Channels pull from resume.ts; any
 * channel without a real value (GitHub, currently) is simply absent rather
 * than shown as a TODO.
 */
export function ContactSection() {
  return (
    <AnimatedSection
      id="contact"
      eyebrow="Launch Sequence"
      title={
        <>
          Let&apos;s build <span className="text-gradient">something people remember</span>
        </>
      }
      subtitle={profile.pitch}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <motion.div variants={revealItem}>
          <div className="glass glow-border rounded-2xl p-6">
            <div className="mono mb-5 flex items-center justify-between text-xs text-muted">
              <span>CONTACT_CHANNELS</span>
              <span className="text-neon-lime">● READY</span>
            </div>
            <ul className="space-y-2">
              {CHANNELS.map((c) => {
                const external = c.href.startsWith("http");
                return (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="focus-ring group flex items-center justify-between rounded-xl border border-line bg-white/[0.03] px-4 py-3 transition-colors hover:border-neon-cyan/50"
                    >
                      <span className="mono text-xs uppercase tracking-wide text-neon-cyan">
                        {c.label}
                      </span>
                      <span className="text-sm text-ink group-hover:text-neon-cyan">
                        {c.value} <span aria-hidden>↗</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton variant="primary" href={`mailto:${social.email}`}>
                Email Me
              </MagneticButton>
              <MagneticButton variant="outline" href={social.resumePdf} download>
                Resume
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        <motion.div variants={revealItem} className="flex flex-col justify-center">
          <p className="scrim-plate mono mb-3 inline-block text-xs text-muted">
            {"// or just talk to the terminal"}
          </p>
          <MiniTerminal />
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
