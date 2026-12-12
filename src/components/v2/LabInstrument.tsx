"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import type { Experiment } from "./Lab";
import { depthSortedSections, STUDY_WIDTH, STUDY_HEIGHT } from "@/lib/v2/fold";
import {
  GENOME_WIDTH,
  GENOME_HEIGHT,
  genomeProjection,
  initialGenomeRadius,
} from "@/lib/v2/genome";
import styles from "./Lab.module.css";

function Genome({ turn, radius }: { turn: number; radius: number }) {
  const geometry = useMemo(
    () => genomeProjection(radius, turn),
    [radius, turn],
  );
  return (
    <svg
      viewBox={`0 0 ${GENOME_WIDTH} ${GENOME_HEIGHT}`}
      role="img"
      aria-label="Projection of two helix strands with adjustable separation and phase."
    >
      {geometry.joins.map(([a, b], i) => (
        <line
          key={i}
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          stroke={i % 4 ? "#71815d" : "#ccdc9c"}
          strokeWidth=".85"
        />
      ))}
      {geometry.strands.map((strand, i) => (
        <g key={i}>
          <polyline
            points={strand
              .map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1))
              .join(" ")}
            fill="none"
            stroke={i ? "#e2e8d2" : "#d6f873"}
            strokeWidth="1.3"
          />
          {strand
            .filter((_, index) => index % 4 === 0)
            .map((p, j) => (
              <circle
                key={j}
                cx={p.x}
                cy={p.y}
                r={1.5 + 0.22 * p.z}
                fill={i ? "#f2f1e9" : "#d6f873"}
              />
            ))}
        </g>
      ))}
    </svg>
  );
}

function Fold({ turn, opening }: { turn: number; opening: number }) {
  const faces = useMemo(
    () => depthSortedSections(opening, turn),
    [opening, turn],
  );
  return (
    <svg
      viewBox={`0 0 ${STUDY_WIDTH} ${STUDY_HEIGHT}`}
      role="img"
      aria-label="Section drawing of the cover sculpture with adjustable spacing and twist."
    >
      <g transform="translate(80 61) scale(.75)" strokeLinejoin="round">
        {faces.map(({ index, polygon }) => (
          <polygon
            key={index}
            points={polygon}
            fill="#20271f"
            stroke={index % 8 === 0 ? "#f2f1e9" : "#b9d984"}
            strokeWidth="1.15"
          />
        ))}
      </g>
    </svg>
  );
}

export default function LabInstrument({
  mode,
  onClose,
}: {
  mode: Experiment;
  onClose: () => void;
}) {
  const isGenome = mode === "genome";
  const [angle, setAngle] = useState(0);
  const [spread, setSpread] = useState(
    isGenome ? Math.round(initialGenomeRadius * 10) : 0,
  );
  const rad = (angle * Math.PI) / 180;
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current?.focus();
  }, []);
  return (
    <>
      <div className={styles.instrumentHeader}>
        <h3 ref={title} tabIndex={-1}>
          {isGenome ? "Digital Genome" : "Fold press"}
        </h3>
        <button type="button" onClick={onClose}>
          Close <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className={styles.viewport}>
        {isGenome ? (
          <Genome radius={spread / 10} turn={rad} />
        ) : (
          <Fold opening={spread / 100} turn={rad} />
        )}
      </div>
      <div className={styles.controls}>
        <label htmlFor="lab-angle">
          {isGenome ? "Phase" : "Twist"}{" "}
          <span aria-hidden="true">{angle}°</span>
          <input
            id="lab-angle"
            type="range"
            aria-valuetext={angle + " degrees"}
            min={isGenome ? 0 : -90}
            max={isGenome ? 360 : 90}
            value={angle}
            onChange={(event) => setAngle(Number(event.target.value))}
          />
        </label>
        <label htmlFor="lab-spread">
          {isGenome ? "Radius" : "Spacing"}{" "}
          <span aria-hidden="true">
            {isGenome ? (spread / 10).toFixed(1) : spread + "%"}
          </span>
          <input
            id="lab-spread"
            type="range"
            aria-valuetext={
              isGenome ? (spread / 10).toFixed(1) : spread + " percent"
            }
            min={isGenome ? 10 : 0}
            max={isGenome ? 36 : 100}
            value={spread}
            onChange={(event) => setSpread(Number(event.target.value))}
          />
        </label>
      </div>
      <p className={styles.method}>
        {isGenome
          ? "Two strands wind seven times around one axis. Phase turns them around that axis, and radius changes how far they sit from it."
          : "Each sheet follows the same curved spine. Twist turns the paper around the spine, and spacing pushes the sections outward."}
      </p>
    </>
  );
}
