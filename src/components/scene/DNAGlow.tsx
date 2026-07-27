"use client";

import { useMemo, useRef } from "react";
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
}

/**
 * A dense curve of points tracing the exact helix formula — reads as a
 * luminous connecting line rather than a wireframe — plus a handful of
 * bright pulses travelling along each strand. Fades in for hero/about and
 * stays out of the way (opacity 0, no per-frame cost beyond the lerp) for
 * every other scene state.
 */
export function DNAGlow({ sceneState, reducedMotion }: DNAGlowProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const radiusRef = useRef(HELIX_RADIUS_HERO);
  const opacityRef = useRef(0);
  const positions = useMemo(
    () => new Float32Array(STRANDS.length * STRAND_SAMPLES * 3),
    []
  );

  const active = sceneState === "hero" || sceneState === "about";

  useFrame((state, delta) => {
    const radiusTarget = sceneState === "about" ? HELIX_RADIUS_ABOUT : HELIX_RADIUS_HERO;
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
        visible={active && !reducedMotion}
      />
    </>
  );
}
