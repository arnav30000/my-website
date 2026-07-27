"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type PathSampler = (t: number) => [number, number, number];

interface EnergyPulsesProps {
  /** One or more parametric paths (t in 0..1) that pulses travel along, looping. */
  paths: PathSampler[];
  /** Pulses per path. */
  perPath?: number;
  /** Loops per second. */
  speed?: number;
  color?: string;
  size?: number;
  visible: boolean;
}

/**
 * A small set of bright, fast-moving points that loop along one or more
 * parametric paths — reused for the DNA's travelling energy pulses and the
 * LastingWords pipeline's data packets. Deliberately separate from the main
 * particle field so its cheap per-frame math never touches the large buffer.
 */
export function EnergyPulses({
  paths,
  perPath = 4,
  speed = 0.18,
  color = "#ffffff",
  size = 0.16,
  visible,
}: EnergyPulsesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const total = paths.length * perPath;
  const positions = useMemo(() => new Float32Array(total * 3), [total]);
  const phase = useMemo(
    () => Array.from({ length: total }, (_, i) => i / perPath),
    [total, perPath]
  );

  useFrame((state, delta) => {
    if (!visible || !pointsRef.current) return;
    let idx = 0;
    paths.forEach((sample) => {
      for (let p = 0; p < perPath; p += 1, idx += 1) {
        phase[idx] = (phase[idx] + delta * speed) % 1;
        const [x, y, z] = sample(phase[idx]);
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = y;
        positions[idx * 3 + 2] = z;
      }
    });
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} visible={visible}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        fog={false}
      />
    </points>
  );
}
