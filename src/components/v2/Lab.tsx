"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./Lab.module.css";

const Instrument = dynamic(() => import("./LabInstrument"), {
  loading: () => (
    <p className={styles.loading} role="status">
      Opening instrument…
    </p>
  ),
});
const experiments = [
  {
    id: "genome",
    name: "Digital Genome",
    description: "Reproject the twin helix from my original portfolio.",
  },
  {
    id: "fold",
    name: "Fold press",
    description: "Change the cut and spacing of the cover sculpture.",
  },
] as const;
export type Experiment = (typeof experiments)[number]["id"];

export default function Lab() {
  const [mode, setMode] = useState<Experiment | null>(null);
  const selectors = useRef<
    Partial<Record<Experiment, HTMLButtonElement | null>>
  >({});
  const current = experiments.find((item) => item.id === mode);

  function close() {
    if (mode) selectors.current[mode]?.focus({ preventScroll: true });
    setMode(null);
  }

  return (
    <section id="lab" className={styles.lab} aria-labelledby="lab-heading">
      <div className={`shell ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.kicker}>02 / Experiments</p>
          <h2 id="lab-heading">
            The <em>Lab.</em>
          </h2>
          <p className={styles.lede}>
            A small workshop for playing with form, geometry and code.
          </p>
          <div className={styles.choices}>
            {experiments.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.choice}
                ref={(element) => {
                  selectors.current[item.id] = element;
                }}
                aria-expanded={mode === item.id}
                aria-controls="lab-workbench"
                onClick={() => (mode === item.id ? close() : setMode(item.id))}
              >
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.description}</small>
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  {mode === item.id ? "−" : "↗"}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div
          className={styles.workbench}
          id="lab-workbench"
          aria-label="Experiment workbench"
        >
          {mode ? (
            <Instrument key={mode} mode={mode} onClose={close} />
          ) : (
            <>
              <div className={styles.poster}>
                <Image
                  src="/studies/genome-print.svg"
                  width={600}
                  height={360}
                  alt="Two projected helix strands, connected by fine diagonal rungs."
                  unoptimized
                />
              </div>
              <p className={styles.plateCaption}>
                <span>Digital Genome</span>
                <span>Orthographic study</span>
              </p>
            </>
          )}
        </div>
        <p className={styles.srOnly} role="status">
          {current ? current.name + " instrument open." : ""}
        </p>
      </div>
    </section>
  );
}
