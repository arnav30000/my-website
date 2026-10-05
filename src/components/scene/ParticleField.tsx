"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { SceneState } from "@/lib/sections";
import type { ShapeSet } from "./shapes";

const ACCENT_BY_STATE: Record<SceneState, string> = {
  cloud: "#4C7DFF",
  hero: "#5B9CFF",
  about: "#2FD8F0",
  skills: "#2FD8F0",
  "project-species": "#6EE7A8",
  "project-truck": "#FFB347",
  "project-lastingwords": "#8B6BFF",
  "project-game": "#FF5FD2",
  hackathons: "#6EE7A8",
  proof: "#2FD8F0",
  experience: "#4C7DFF",
  resume: "#8B6BFF",
  routes: "#4C7DFF",
  beyond: "#8B6BFF",
  identity: "#2FD8F0",
  contact: "#4C7DFF",
};

/** Point size per state — hero/about read denser and bolder than utility states. */
const SIZE_BY_STATE: Record<SceneState, number> = {
  cloud: 0.07,
  hero: 0.095,
  about: 0.085,
  skills: 0.07,
  "project-species": 0.075,
  "project-truck": 0.07,
  "project-lastingwords": 0.075,
  "project-game": 0.06,
  hackathons: 0.045,
  proof: 0.065,
  experience: 0.07,
  resume: 0.08,
  routes: 0.065,
  beyond: 0.07,
  identity: 0.08,
  contact: 0.08,
};

interface CameraTarget {
  position: [number, number, number];
  fov: number;
}

/** Camera choreography — one framing per scene state, eased into every frame. */
const CAMERA_BY_STATE: Record<SceneState, CameraTarget> = {
  cloud: { position: [0, 0, 17], fov: 52 },
  hero: { position: [0, 0, 12.5], fov: 48 },
  about: { position: [2.2, 0.4, 10.5], fov: 46 },
  skills: { position: [0, 0.8, 9], fov: 44 },
  "project-species": { position: [0.5, 0.6, 10], fov: 44 },
  "project-truck": { position: [0.2, 0.1, 13.5], fov: 46 },
  "project-lastingwords": { position: [0, 0, 13], fov: 46 },
  "project-game": { position: [0, 5.5, 8], fov: 46 },
  hackathons: { position: [0, 0, 15], fov: 50 },
  proof: { position: [0, 0, 13], fov: 48 },
  experience: { position: [0, 0, 10.5], fov: 40 },
  resume: { position: [0, 0, 9.5], fov: 44 },
  routes: { position: [0, -0.6, 14], fov: 50 },
  beyond: { position: [0, 0, 21], fov: 56 },
  identity: { position: [0, 0, 13], fov: 46 },
  contact: { position: [0, 0, 16], fov: 50 },
};

/**
 * -------------------------------------------------------------------------
 * Pre-Skills-only choreography. Everything in this block only ever runs
 * while `preSkillsProgressRef.current < 1` (i.e. somewhere between the top
 * of Hero and the moment Skills' own discrete trigger takes over). Once
 * progress reaches 1, none of this executes again and the component falls
 * back byte-for-byte to the pre-existing discrete sceneState behaviour.
 * -------------------------------------------------------------------------
 */
type PreSkillsShapeKey = "column" | "dna" | "loosen" | "network";

interface PreSkillsSegment {
  from: number;
  to: number;
  a: PreSkillsShapeKey;
  b: PreSkillsShapeKey;
}

/** Mirrors the brief's 0-18 / 18-38 / 38-58 / 58-75 / 75-92 / 92-100 staging. */
const PRESKILLS_SEGMENTS: PreSkillsSegment[] = [
  { from: 0.0, to: 0.18, a: "column", b: "column" },
  { from: 0.18, to: 0.38, a: "column", b: "dna" },
  { from: 0.38, to: 0.58, a: "dna", b: "dna" },
  { from: 0.58, to: 0.75, a: "dna", b: "loosen" },
  { from: 0.75, to: 0.92, a: "loosen", b: "network" },
  { from: 0.92, to: 1.0, a: "network", b: "network" },
];

interface PreSkillsCameraKeyframe {
  p: number;
  position: [number, number, number];
  fov: number;
}

/** The final keyframe intentionally equals CAMERA_BY_STATE.skills so the
 * handoff to the discrete system never produces a camera jump. */
const PRESKILLS_CAMERA: PreSkillsCameraKeyframe[] = [
  { p: 0.0, position: [0, 0, 15.5], fov: 50 },
  { p: 0.18, position: [0, 0, 15.5], fov: 50 },
  { p: 0.38, position: [0, 0.1, 13], fov: 47 },
  { p: 0.58, position: [0, 0.25, 10.8], fov: 45 },
  { p: 0.75, position: [0, 0.15, 12], fov: 46 },
  { p: 0.92, position: [0, 0.8, 9.4], fov: 44.3 },
  { p: 1.0, position: CAMERA_BY_STATE.skills.position, fov: CAMERA_BY_STATE.skills.fov },
];

function resolvePreSkillsCamera(progress: number): CameraTarget {
  let lo = PRESKILLS_CAMERA[0];
  let hi = PRESKILLS_CAMERA[PRESKILLS_CAMERA.length - 1];
  for (let i = 0; i < PRESKILLS_CAMERA.length - 1; i += 1) {
    if (progress >= PRESKILLS_CAMERA[i].p && progress <= PRESKILLS_CAMERA[i + 1].p) {
      lo = PRESKILLS_CAMERA[i];
      hi = PRESKILLS_CAMERA[i + 1];
      break;
    }
  }
  const span = hi.p - lo.p || 1;
  const t = THREE.MathUtils.clamp((progress - lo.p) / span, 0, 1);
  return {
    position: [
      THREE.MathUtils.lerp(lo.position[0], hi.position[0], t),
      THREE.MathUtils.lerp(lo.position[1], hi.position[1], t),
      THREE.MathUtils.lerp(lo.position[2], hi.position[2], t),
    ],
    fov: THREE.MathUtils.lerp(lo.fov, hi.fov, t),
  };
}

/** Keeps the structure clear of the left-side content-safe zone through most
 * of the sequence, easing back to centred (0) right as Skills takes over. */
function resolvePreSkillsXOffset(progress: number): number {
  const HOLD = 2.1;
  if (progress < 0.85) return HOLD;
  const t = THREE.MathUtils.clamp((progress - 0.85) / 0.15, 0, 1);
  return THREE.MathUtils.lerp(HOLD, 0, t);
}

/** Soft circular sprite so points read as glowing dots rather than hard squares. */
function useDotTexture(): THREE.Texture {
  return useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.4, "rgba(255,255,255,0.9)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);
}

/** Builds a static line-segment position buffer from persistent-index pairs. */
function pairsToSegmentCount(pairs: [number, number][]): number {
  return pairs.length;
}

interface ParticleFieldProps {
  shapeSet: ShapeSet;
  sceneState: SceneState;
  count: number;
  reducedMotion: boolean;
  /** 1 on desktop/tablet, reduced on mobile so camera choreography stays gentle. */
  intensity: number;
  /** 0..1 across Hero -> Skills; read directly (no re-renders). >=1 means
   * "handed off" — every branch below falls back to the untouched discrete
   * sceneState behaviour used by Skills and every section after it. */
  preSkillsProgressRef?: React.RefObject<number>;
}

export function ParticleField({
  shapeSet,
  sceneState,
  count,
  reducedMotion,
  intensity,
  preSkillsProgressRef,
}: ParticleFieldProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const rungLinesRef = useRef<THREE.LineSegments>(null);
  const hubLinesRef = useRef<THREE.LineSegments>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const rungMaterialRef = useRef<THREE.LineBasicMaterial>(null);
  const hubMaterialRef = useRef<THREE.LineBasicMaterial>(null);
  const texture = useDotTexture();
  const { size } = useThree();
  // Mount-time only — scales absolute point sizes gently for very small or
  // very large canvases without re-deriving anything per frame.
  const responsiveScale = useMemo(() => THREE.MathUtils.clamp(size.width / 1440, 0.72, 1.25), [size.width]);

  const current = useMemo(() => new Float32Array(shapeSet.positions.cloud), [shapeSet]);
  const targetColor = useRef(new THREE.Color(ACCENT_BY_STATE.cloud));
  const currentColor = useRef(new THREE.Color(ACCENT_BY_STATE.cloud));
  const currentSize = useRef(SIZE_BY_STATE.cloud);
  const breatheAmount = useRef(0);
  const breathePhase = useRef(0);
  const groupXOffset = useRef(0);

  const preSkillsShapes = useMemo(
    () => ({
      column: shapeSet.preSkills.heroColumn,
      dna: shapeSet.positions.hero,
      loosen: shapeSet.preSkills.dnaLoosen,
      network: shapeSet.positions.skills,
    }),
    [shapeSet]
  );

  const rungSegCount = pairsToSegmentCount(shapeSet.dnaRungPairs);
  const hubSegCount = pairsToSegmentCount(shapeSet.networkHubPairs);
  const rungBuffer = useMemo(() => new Float32Array(rungSegCount * 2 * 3), [rungSegCount]);
  const hubBuffer = useMemo(() => new Float32Array(hubSegCount * 2 * 3), [hubSegCount]);

  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  useEffect(() => {
    targetColor.current = new THREE.Color(ACCENT_BY_STATE[sceneState]);
  }, [sceneState]);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((state, delta) => {
    const rawProgress = preSkillsProgressRef?.current ?? undefined;
    const preSkillsActive =
      !reducedMotion && rawProgress !== undefined && rawProgress < 0.999;

    if (preSkillsActive) {
      // -- Pre-Skills path: direct, scrubbed keyframe blend. No time-based
      // lerp on position — the value is already exactly where scroll says
      // it should be, so it stays perfectly reversible with zero lag. --
      const progress = rawProgress as number;
      let segment = PRESKILLS_SEGMENTS[0];
      for (const s of PRESKILLS_SEGMENTS) {
        if (progress >= s.from) segment = s;
      }
      const span = segment.to - segment.from || 1;
      const localT = THREE.MathUtils.clamp((progress - segment.from) / span, 0, 1);
      const shapeA = preSkillsShapes[segment.a];
      const shapeB = preSkillsShapes[segment.b];

      for (let i = 0; i < current.length; i += 1) {
        current[i] = shapeA[i] + (shapeB[i] - shapeA[i]) * localT;
      }
    } else {
      // -- Unchanged discrete-state path used by Skills and every section
      // after it (and as the reduced-motion fallback before Skills too). --
      const target = shapeSet.positions[sceneState];
      const k = reducedMotion ? 1 : Math.min(1, delta * 2.4);
      for (let i = 0; i < current.length; i += 1) {
        current[i] += (target[i] - current[i]) * k;
      }
    }

    const posAttr = pointsRef.current?.geometry.attributes.position as
      | THREE.BufferAttribute
      | undefined;
    if (posAttr) {
      posAttr.needsUpdate = true;
    }

    // Rung/hub line visibility tracks whichever system currently owns the
    // shape: the scrubbed progress while pre-Skills is active, the discrete
    // sceneState once handed off — so the lines never fall out of sync with
    // what the main particles are actually doing this frame.
    if (rungLinesRef.current) {
      rungLinesRef.current.visible = preSkillsActive
        ? rawProgress! >= 0.16 && rawProgress! < 0.62
        : sceneState === "hero" || sceneState === "about";
    }
    if (hubLinesRef.current) {
      hubLinesRef.current.visible = preSkillsActive
        ? rawProgress! >= 0.74
        : sceneState === "skills" || sceneState === "proof";
    }

    if (rungLinesRef.current) {
      shapeSet.dnaRungPairs.forEach(([a, b], i) => {
        rungBuffer[i * 6] = current[a * 3];
        rungBuffer[i * 6 + 1] = current[a * 3 + 1];
        rungBuffer[i * 6 + 2] = current[a * 3 + 2];
        rungBuffer[i * 6 + 3] = current[b * 3];
        rungBuffer[i * 6 + 4] = current[b * 3 + 1];
        rungBuffer[i * 6 + 5] = current[b * 3 + 2];
      });
      const attr = rungLinesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      attr.needsUpdate = true;
    }

    if (hubLinesRef.current) {
      shapeSet.networkHubPairs.forEach(([a, b], i) => {
        hubBuffer[i * 6] = current[a * 3];
        hubBuffer[i * 6 + 1] = current[a * 3 + 1];
        hubBuffer[i * 6 + 2] = current[a * 3 + 2];
        hubBuffer[i * 6 + 3] = current[b * 3];
        hubBuffer[i * 6 + 4] = current[b * 3 + 1];
        hubBuffer[i * 6 + 5] = current[b * 3 + 2];
      });
      const attr = hubLinesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      attr.needsUpdate = true;
    }

    currentColor.current.lerp(targetColor.current, Math.min(1, delta * 1.6));
    if (materialRef.current) materialRef.current.color.copy(currentColor.current);
    if (rungMaterialRef.current) rungMaterialRef.current.color.copy(currentColor.current);
    if (hubMaterialRef.current) hubMaterialRef.current.color.copy(currentColor.current);

    const sizeTarget = SIZE_BY_STATE[sceneState] * responsiveScale;
    currentSize.current += (sizeTarget - currentSize.current) * Math.min(1, delta * 2);
    if (materialRef.current) materialRef.current.size = currentSize.current;

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += delta * 0.035;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.current.y * 0.12 * intensity,
        0.03
      );

      // The final "AB" formation breathes gently rather than sitting static.
      const breatheTarget = sceneState === "identity" ? 1 : 0;
      breatheAmount.current += (breatheTarget - breatheAmount.current) * Math.min(1, delta * 2);
      breathePhase.current += delta;
      const scale = 1 + Math.sin(breathePhase.current * 1.1) * 0.018 * breatheAmount.current;
      groupRef.current.scale.setScalar(scale);
    }

    // Content-safe horizontal framing, pre-Skills only — eases back to
    // exactly centred well before handoff so every later state (which never
    // touches position.x) sees it settled at 0.
    if (groupRef.current) {
      const xTarget = preSkillsActive ? resolvePreSkillsXOffset(rawProgress as number) : 0;
      groupXOffset.current += (xTarget - groupXOffset.current) * Math.min(1, delta * 3);
      groupRef.current.position.x = groupXOffset.current;
    }

    // Camera choreography: ease toward the active framing, with a small
    // pointer-parallax offset layered on top (disabled under reduced motion).
    const cam = state.camera as THREE.PerspectiveCamera;
    const camTarget = preSkillsActive
      ? resolvePreSkillsCamera(rawProgress as number)
      : CAMERA_BY_STATE[sceneState];
    const parallaxX = reducedMotion ? 0 : pointer.current.x * 0.5 * intensity;
    const parallaxY = reducedMotion ? 0 : -pointer.current.y * 0.35 * intensity;
    const camK = reducedMotion ? 1 : Math.min(1, delta * 1.1);
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, camTarget.position[0] + parallaxX, camK);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, camTarget.position[1] + parallaxY, camK);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, camTarget.position[2], camK);
    cam.fov = THREE.MathUtils.lerp(cam.fov, camTarget.fov, camK);
    cam.updateProjectionMatrix();
    cam.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[current, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={materialRef}
          map={texture}
          size={SIZE_BY_STATE.cloud}
          sizeAttenuation
          transparent
          opacity={0.92}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          color={ACCENT_BY_STATE.cloud}
          fog
        />
      </points>

      {rungSegCount > 0 && (
        <lineSegments ref={rungLinesRef} visible={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[rungBuffer, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            ref={rungMaterialRef}
            transparent
            opacity={0.3}
            color={ACCENT_BY_STATE.hero}
            fog
          />
        </lineSegments>
      )}

      {hubSegCount > 0 && (
        <lineSegments ref={hubLinesRef} visible={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[hubBuffer, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            ref={hubMaterialRef}
            transparent
            opacity={0.18}
            color={ACCENT_BY_STATE.skills}
            fog
          />
        </lineSegments>
      )}
    </group>
  );
}
