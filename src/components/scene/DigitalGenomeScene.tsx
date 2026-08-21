"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { ParticleField } from "./ParticleField";
import { DNAGlow } from "./DNAGlow";
import { ScanPlane } from "./ScanPlane";
import { EnergyPulses } from "./EnergyPulses";
import { buildShapeSet } from "./shapes";
import { skillCategories } from "@/data/resume";
import {
  detectDeviceTier,
  particleCountForTier,
  cappedDpr,
  type DeviceTier,
} from "@/lib/performance";
import type { SceneState } from "@/lib/sections";
import { usePreSkillsScrub } from "@/hooks/usePreSkillsScrub";

interface DigitalGenomeSceneProps {
  sceneState: SceneState;
  reducedMotion: boolean;
  ready: boolean;
}

const pipelinePath = (t: number): [number, number, number] => [-7 + t * 14, 0, 0];

/**
 * Persistent, single canvas behind all page content. One particle field
 * whose target shape changes with `sceneState` — every section reuses this
 * same scene rather than mounting its own WebGL context. Supporting layers
 * (DNA glow/pulses, the species scan plane, the pipeline's travelling
 * packets, and bloom) live here so ParticleField itself stays focused on
 * the core morph.
 */
export function DigitalGenomeScene({ sceneState, reducedMotion, ready }: DigitalGenomeSceneProps) {
  const [paused, setPaused] = useState(false);
  const tier = useMemo<DeviceTier>(() => detectDeviceTier(), []);
  const count = useMemo(() => particleCountForTier(tier), [tier]);
  const dpr = useMemo(() => cappedDpr(tier), [tier]);
  const shapeSet = useMemo(() => buildShapeSet(count, skillCategories.length), [count]);
  const intensity = tier === "mobile" ? 0.5 : 1;
  const bloomEnabled = tier === "desktop" && !reducedMotion;
  const preSkillsProgressRef = usePreSkillsScrub(ready && !reducedMotion);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div className="scene-canvas-layer">
      <Canvas
        dpr={dpr}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 14], fov: 50, near: 0.1, far: 100 }}
        frameloop={paused ? "never" : "always"}
      >
        <fog attach="fog" args={["#03050a", 11, 30]} />
        <ParticleField
          shapeSet={shapeSet}
          sceneState={sceneState}
          count={count}
          reducedMotion={reducedMotion}
          intensity={intensity}
          preSkillsProgressRef={preSkillsProgressRef}
        />
        <DNAGlow
          sceneState={sceneState}
          reducedMotion={reducedMotion}
          preSkillsProgressRef={preSkillsProgressRef}
        />
        <ScanPlane visible={sceneState === "project-species"} reducedMotion={reducedMotion} />
        <ScanPlane
          visible={sceneState === "identity"}
          reducedMotion={reducedMotion}
          color="#e8f7ff"
          sweepMin={-5.4}
          sweepMax={5.4}
          sweepSeconds={2.2}
          maxOpacity={0.65}
        />
        <EnergyPulses
          paths={[pipelinePath]}
          perPath={5}
          speed={0.1}
          color="#e8e2ff"
          size={0.17}
          visible={sceneState === "project-lastingwords" && !reducedMotion}
        />
        {bloomEnabled && (
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.4}
              luminanceThreshold={0.4}
              luminanceSmoothing={0.7}
              mipmapBlur
              radius={0.55}
            />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
