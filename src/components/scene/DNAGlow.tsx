"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SceneState } from "@/lib/sections";
import { HELIX_RADIUS_ABOUT, HELIX_RADIUS_HERO, pointOnHelix } from "./shapes/dna";
import { EnergyPulses } from "./EnergyPulses";

const STRAND_SAMPLES = 260;
const STRANDS = [0, Math.PI];

interface DNAGlowProps {
  sceneState: SceneState;
  reducedMotion: boolean;
  /** When provided, opacity/radius follow the pre-Skills scrub progress
   * instead of the discrete sceneState — keeping the curve overlay in sync
   * with the same window the main particle blend uses for its DNA phase. */
  preSkillsProgressRef?: React.RefObject<number>;
}

/**
 * A dense curve of points tracing the exact helix formula — reads as a
 * luminous connecting line rather than a wireframe — plus a handful of
 * bright pulses travelling along each strand. Fades in for the DNA phase and
 * stays out of the way (opacity 0, no per-frame cost beyond the lerp)
 * everywhere else.
 */
export function DNAGlow({ sceneState, reducedMotion, preSkillsProgressRef }: DNAGlowProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const radiusRef = useRef(HELIX_RADIUS_HERO);
  const opacityRef = useRef(0);
  const lastActiveRef = useRef(false);
  const [pulsesActive, setPulsesActive] = useState(false);
  const positions = useMemo(
    () => new Float32Array(STRANDS.length * STRAND_SAMPLES * 3),
    []
  );

  useFrame((state, delta) => {
    const progress = preSkillsProgressRef?.current ?? undefined;
    const preSkillsActive = !reducedMotion && progress !== undefined && progress < 0.999;

    let active: boolean;
    let radiusTarget: number;
    if (preSkillsActive) {
      const p = progress as number;
      active = p >= 0.18 && p < 0.66;
      // Widen right through the "loosen" stage so the strands visibly
      // spread apart just before they let go of the rungs.
      radiusTarget = THREE.MathUtils.lerp(
        HELIX_RADIUS_HERO,
        HELIX_RADIUS_ABOUT,
        THREE.MathUtils.smoothstep(p, 0.5, 0.66)
      );
    } else {
      active = sceneState === "hero" || sceneState === "about";
      radiusTarget = sceneState === "about" ? HELIX_RADIUS_ABOUT : HELIX_RADIUS_HERO;
    }

    // Pulses need an up-to-date boolean each frame (unlike `sceneState`,
    // `progress` is a ref and doesn't trigger re-renders) — but state should
    // only actually update on real transitions, not every frame.
    if (active !== lastActiveRef.current) {
      lastActiveRef.current = active;
      setPulsesActive(active);
    }

    const k = reducedMotion ? 1 : Math.min(1, delta * 2.2);
    radiusRef.current += (radiusTarget - radiusRef.current) * k;
    opacityRef.current += ((active ? 1 : 0) - opacityRef.current) * Math.min(1, delta * 3);

    if (opacityRef.current > 0.005 && pointsRef.current) {
      let idx = 0;
      STRANDS.forEach((phase) => {
        for (let i = 0; i < STRAND_SAMPLES; i += 1, idx += 1) {
          const t = i / (STRAND_SAMPLES - 1);
          const [x, y, z] = pointOnHelix(t, radiusRef.current, phase);
          positions[idx * 3] = x;
          positions[idx * 3 + 1] = y;
          positions[idx * 3 + 2] = z;
        }
      });
      const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      attr.needsUpdate = true;
    }

    if (materialRef.current) materialRef.current.opacity = opacityRef.current * 0.9;
  });

  const paths = useMemo(
    () =>
      STRANDS.map(
        (phase) =>
          ((t: number) => pointOnHelix(t, radiusRef.current, phase)) as (
            t: number
          ) => [number, number, number]
      ),
    []
  );

  const pulsesVisible = !reducedMotion && pulsesActive;

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={materialRef}
          color="#bfe8ff"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          fog
        />
      </points>
      <EnergyPulses
        paths={paths}
        perPath={3}
        speed={0.12}
        color="#ffffff"
        size={0.15}
        visible={pulsesVisible}
      />
    </>
  );
}
