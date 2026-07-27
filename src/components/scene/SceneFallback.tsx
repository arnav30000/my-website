/**
 * Static, dependency-free backdrop shown when WebGL is unavailable or the
 * user prefers reduced motion. Keeps the same colour language as the 3D
 * scene without any animation loop.
 */
export function SceneFallback() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-30" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#0b1226_0%,#070b14_45%,#03050a_100%)]" />
      <div className="absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue/10 blur-[160px]" />
      <div className="absolute bottom-0 right-1/4 h-[420px] w-[420px] rounded-full bg-neon-violet/10 blur-[140px]" />
      <div className="absolute inset-0 bg-grid-faint bg-[size:64px_64px] opacity-[0.06]" />
    </div>
  );
}
