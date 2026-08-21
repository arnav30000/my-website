"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";
import {
  dronePositions,
  droneArmLinePositions,
  droneBackdropPositions,
} from "@/components/scene/shapes/drone";
import { usePrefersReducedMotion } from "@/lib/hooks";

const DRONE_POINT_COUNT = 420;
const BACKDROP_POINT_COUNT = 160;

/** The drone model itself — gently bobs, drifts in a slow loop, and yaws. */
function DroneModel() {
  const groupRef = useRef<Group>(null);
  const positions = useMemo(() => dronePositions(DRONE_POINT_COUNT), []);
  const armLines = useMemo(() => droneArmLinePositions(), []);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) return;
    const t = clock.getElapsedTime();
    group.position.y = Math.sin(t * 0.9) * 0.22;
    // A wide, slow sweep — the scene's strip is short and wide, so the drone
    // needs real horizontal range to read as "hovering around" rather than
    // sitting still in a small patch of the middle.
    group.position.x = Math.cos(t * 0.28) * 2.6;
    group.position.z = Math.sin(t * 0.28) * 0.4;
    // Gentle bank/tilt into the direction of travel, plus a faster idle
    // rotor-vibration-style micro wobble so it doesn't read as static.
    group.rotation.z = Math.sin(t * 0.28) * -0.12;
    group.rotation.x = Math.sin(t * 0.6) * 0.05;
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={DRONE_POINT_COUNT}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.065} color="#2FD8F0" transparent opacity={0.95} sizeAttenuation />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={8} array={armLines} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color="#2FD8F0" transparent opacity={0.35} />
      </lineSegments>
      {/* Soft glow at the body hub — a single oversized point behind the
          crisp body cluster, reads as a small hover light. */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={1}
            array={new Float32Array([0, 0, -0.05])}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.5} color="#8B6BFF" transparent opacity={0.35} sizeAttenuation />
      </points>
    </group>
  );
}

/** Sparse, mostly-static dots filling out the frame behind the drone. */
function Backdrop() {
  const positions = useMemo(() => droneBackdropPositions(BACKDROP_POINT_COUNT), []);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={BACKDROP_POINT_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.022} color="#8B6BFF" transparent opacity={0.3} sizeAttenuation />
    </points>
  );
}

/**
 * A small, self-contained decorative scene for the Drone Footage block: a
 * sparse dot backdrop plus a tiny drone-shaped point cloud that hovers and
 * drifts in place. Deliberately independent of the persistent global scene
 * (SceneController) — its own small Canvas, scoped to just this section, so
 * it never has to hook into the site-wide scroll-state machine. Mounted by
 * BeyondCode.tsx inside its own dedicated, unobstructed strip (desktop
 * only — a second WebGL context isn't worth its cost on mobile for a
 * purely decorative flourish). Skipped entirely under reduced-motion, same
 * as the rest of the site's decorative animation.
 */
export function DroneHoverScene() {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <Canvas camera={{ position: [0, 0, 4.3], fov: 50 }} gl={{ alpha: true, antialias: true }}>
        <Backdrop />
        <DroneModel />
      </Canvas>
    </div>
  );
}
