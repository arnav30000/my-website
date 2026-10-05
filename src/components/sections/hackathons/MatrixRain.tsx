"use client";

import { useEffect, useRef, type RefObject } from "react";
import styles from "./MatrixRain.module.css";

interface MatrixRainProps {
  stageRef: RefObject<HTMLDivElement>;
  paused: boolean;
  reducedMotion: boolean;
}
interface Stream { x: number; head: number; speed: number; length: number; size: number; seed: number; }

/** Binary rain drawn at 28 fps, suspended when offscreen or in a hidden tab. */
export function MatrixRain({ stageRef, paused, reducedMotion }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const settingsRef = useRef({ paused, reducedMotion });
  settingsRef.current = { paused, reducedMotion };

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    let width = 0;
    let height = 0;
    let streams: Stream[] = [];
    let visible = false;
    let frame = 0;
    let previousTime = 0;
    let lastPaint = 0;
    let elapsed = 0;

    const random = (seed: number) => {
      const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
      return value - Math.floor(value);
    };

    function draw(delta: number) {
      if (!ctx) return;
      elapsed += delta;
      ctx.fillStyle = "#020805";
      ctx.fillRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const stream of streams) {
        stream.head += stream.speed * delta;
        const spacing = stream.size * 1.45;
        if (stream.head - stream.length * spacing > height) stream.head = -spacing * 2;
        if (stream.head > 0 && stream.head < height) {
          const glow = ctx.createRadialGradient(stream.x, stream.head, 0, stream.x, stream.head, 26);
          glow.addColorStop(0, "rgba(113, 255, 46, .19)");
          glow.addColorStop(1, "rgba(113, 255, 46, 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(stream.x - 26, stream.head - 26, 52, 52);
        }
        ctx.font = `${stream.size}px ui-monospace, SFMono-Regular, monospace`;
        for (let row = 0; row < stream.length; row += 1) {
          const y = stream.head - row * spacing;
          if (y < -20 || y > height + 20) continue;
          const strength = 1 - row / stream.length;
          const flicker = random(stream.seed + row * 3.3 + Math.floor(elapsed * 1.5));
          if (flicker < .15 && row > 2) continue;
          const digit = random(stream.seed * 4 + row * 7 + Math.floor(elapsed * 2)) > .5 ? "1" : "0";
          ctx.shadowBlur = row === 0 ? 12 : 0;
          ctx.shadowColor = "#9aff3f";
          ctx.fillStyle = row === 0
            ? "rgba(203, 255, 150, .92)"
            : `rgba(112, 242, 42, ${strength * strength * .78})`;
          ctx.fillText(digit, stream.x, y);
        }
      }
      ctx.shadowBlur = 0;
    }

    function resize() {
      if (!canvas || !ctx) return;
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const columns = Math.ceil(width / (width < 768 ? 24 : 26));
      streams = Array.from({ length: columns }, (_, index) => ({
        x: (index + .5) * width / columns,
        head: random(index + 3) * (height + 460),
        speed: 32 + random(index + 17) * 60,
        length: 12 + Math.floor(random(index + 52) * 25),
        size: (width < 768 ? 10 : 13) + random(index + 103) * 5,
        seed: index * 2.74,
      }));
      draw(0);
    }

    function animate(time: number) {
      frame = 0;
      if (!visible || document.hidden || settingsRef.current.paused || settingsRef.current.reducedMotion) return;
      if (time - lastPaint >= 1000 / 28) {
        const delta = previousTime ? Math.min((time - previousTime) / 1000, .08) : 0;
        draw(delta);
        previousTime = time;
        lastPaint = time;
      }
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      if (visible && !document.hidden && !settingsRef.current.paused && !settingsRef.current.reducedMotion) frame = requestAnimationFrame(animate);
    }

    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    intersection.observe(stage);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("matrix:settings", sync);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("matrix:settings", sync);
    };
  }, [stageRef]);

  useEffect(() => {
    canvasRef.current?.dispatchEvent(new Event("matrix:settings"));
  }, [paused, reducedMotion]);

  return <div className={styles.frame} aria-hidden="true"><canvas ref={canvasRef} className={styles.canvas} /><div className={styles.veil} /></div>;
}
