"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ScanPlaneProps {
  visible: boolean;
  reducedMotion: boolean;
  color?: string;
  sweepMin?: number;
  sweepMax?: number;
  sweepSeconds?: number;
  maxOpacity?: number;
}

/**
 * A thin luminous plane that sweeps back and forth along X — the species
 * "scanning" motif, and reused (brighter, faster) as the light pulse that
 * travels across the final "AB" identity formation.
 */
export function ScanPlane({
  visible,
  reducedMotion,
  color = "#bfe8ff",
  sweepMin = -4.2,
  sweepMax = 4.8,
  sweepSeconds = 3.2,
  maxOpacity = 0.5,
}: ScanPlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);
  const opacityRef = useRef(0);
  const tRef = useRef(0);

  useFrame((state, delta) => {
    opacityRef.current += ((visible ? 1 : 0) - opacityRef.current) * Math.min(1, delta * 3);
    if (materialRef.current) materialRef.current.opacity = opacityRef.current * maxOpacity;
    if (!meshRef.current) return;

    if (!reducedMotion) {
      tRef.current = (tRef.current + delta / sweepSeconds) % 1;
    }
    const sweep = 0.5 - 0.5 * Math.cos(tRef.current * Math.PI * 2); // ease back and forth
    meshRef.current.position.x = THREE.MathUtils.lerp(sweepMin, sweepMax, sweep);
  });

  return (
    <mesh ref={meshRef} rotation={[0, Math.PI / 2, 0]}>
      <planeGeometry args={[4, 6]} />
      <meshBasicMaterial
        ref={materialRef}
        color={color}
        transparent
        opacity={0}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        fog={false}
      />
    </mesh>
  );
}
