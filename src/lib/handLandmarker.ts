import type { HandLandmarker } from "@mediapipe/tasks-vision";

/**
 * Lazily loads and caches a single HandLandmarker instance. The package is
 * dynamically imported so its WASM runtime is only fetched once a visitor
 * actually turns Camera Mode on, never as part of the initial page load.
 * The WASM fileset is pinned to the installed package version so the JS
 * bindings and the runtime never drift apart.
 */
const WASM_BASE_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.0.1/wasm";
const MODEL_ASSET_URL =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

let landmarkerPromise: Promise<HandLandmarker> | null = null;

export function loadHandLandmarker(): Promise<HandLandmarker> {
  if (!landmarkerPromise) {
    landmarkerPromise = import("@mediapipe/tasks-vision")
      .then(async ({ HandLandmarker, FilesetResolver }) => {
        const vision = await FilesetResolver.forVisionTasks(WASM_BASE_URL);
        return HandLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: MODEL_ASSET_URL, delegate: "GPU" },
          // Two hands so scrolling (one hand) and pointing/clicking (the
          // other) can run fully independently — see assignHandRoles.
          numHands: 2,
          runningMode: "VIDEO",
          minHandDetectionConfidence: 0.6,
          minTrackingConfidence: 0.6,
          minHandPresenceConfidence: 0.6,
        });
      })
      .catch((error: unknown) => {
        landmarkerPromise = null;
        throw error;
      });
  }
  return landmarkerPromise;
}
