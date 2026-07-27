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
  "project-lastingwords": "#8B6BFF",
  "project-game": "#FF5FD2",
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
  "project-lastingwords": 0.075,
  "project-game": 0.06,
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
  "project-lastingwords": { position: [0, 0, 13], fov: 46 },
  "project-game": { position: [0, 5.5, 8], fov: 46 },
  proof: { position: [0, 0, 13], fov: 48 },
  experience: { position: [0, 0, 10.5], fov: 40 },
  resume: { position: [0, 0, 9.5], fov: 44 },
  routes: { position: [0, -0.6, 14], fov: 50 },
  beyond: { position: [0, 0, 21], fov: 56 },
  identity: { position: [0, 0, 13], fov: 46 },
  contact: { position: [0, 0, 16], fov: 50 },
};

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
}

export function ParticleField({
  shapeSet,
  sceneState,
  count,
  reducedMotion,
  intensity,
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

  const showDnaLines = sceneState === "hero" || sceneState === "about";
  const showNetworkLines = sceneState === "skills" || sceneState === "proof";

  useFrame((state, delta) => {
    const target = shapeSet.positions[sceneState];
    const k = reducedMotion ? 1 : Math.min(1, delta * 2.4);

    for (let i = 0; i < current.length; i += 1) {
      current[i] += (target[i] - current[i]) * k;
    }

    const posAttr = pointsRef.current?.geometry.attributes.position as
      | THREE.BufferAttribute
      | undefined;
    if (posAttr) {
      posAttr.needsUpdate = true;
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

    // Camera choreography: ease toward the active state's framing, with a
    // small pointer-parallax offset layered on top (disabled under reduced motion).
    const cam = state.camera as THREE.PerspectiveCamera;
    const camTarget = CAMERA_BY_STATE[sceneState];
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
        <lineSegments ref={rungLinesRef} visible={showDnaLines}>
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
        <lineSegments ref={hubLinesRef} visible={showNetworkLines}>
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
