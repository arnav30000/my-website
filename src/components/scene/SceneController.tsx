"use client";

import { useScrollScene } from "@/hooks/useScrollScene";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { DigitalGenomeScene } from "./DigitalGenomeScene";
import { SceneFallback } from "./SceneFallback";

/**
 * Decides between the live 3D genome and the static fallback (no WebGL, or
 * the user prefers reduced motion), and owns the single scroll-driven scene
 * state shared by the whole page.
 */
export function SceneController({ ready }: { ready: boolean }) {
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const { sceneState } = useScrollScene(ready && !reducedMotion);

  if (reducedMotion || webglSupported === false) {
    return <SceneFallback />;
  }

  if (webglSupported === null) {
    // Still checking — render the fallback so there's never a blank frame.
    return <SceneFallback />;
  }

  return <DigitalGenomeScene sceneState={sceneState} reducedMotion={false} ready={ready} />;
}
