"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import styles from "./FoldStudy.module.css";

export default function FoldStudy() {
  const [inspect, setInspect] = useState(false);
  const [peek, setPeek] = useState(false);
  const [cut, setCut] = useState(52);
  const [sweeping, setSweeping] = useState(false);
  const dragId = useRef<number | null>(null);
  const slider = useRef<HTMLInputElement>(null);

  function placeCut(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setCut(
      Math.max(
        0,
        Math.min(
          100,
          Math.round((100 * (event.clientX - rect.left)) / rect.width),
        ),
      ),
    );
  }

  function moveLoupe(event: PointerEvent<HTMLDivElement>) {
    const { offsetX, offsetY } = event.nativeEvent;
    event.currentTarget.style.setProperty("--loupe-x", offsetX + "px");
    event.currentTarget.style.setProperty("--loupe-y", offsetY + "px");
  }

  function enterStudy(event: PointerEvent<HTMLDivElement>) {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (inspect || event.pointerType === "touch" || !finePointer.matches)
      return;
    moveLoupe(event);
    setPeek(true);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!inspect || event.button !== 0) return;
    setSweeping(false);
    dragId.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    placeCut(event);
  }

  function toggleInspection() {
    setPeek(false);
    if (!inspect) {
      setCut(52);
      setSweeping(true);
      requestAnimationFrame(() =>
        slider.current?.focus({ preventScroll: true }),
      );
    }
    setInspect(!inspect);
  }

  return (
    <figure
      className={styles.study}
      style={{ "--cut": cut + "%" } as CSSProperties}
    >
      <div
        className={styles.stage}
        data-inspect={inspect || undefined}
        data-sweeping={(inspect && sweeping) || undefined}
        onPointerEnter={enterStudy}
        onPointerLeave={() => setPeek(false)}
        onPointerDown={startDrag}
        onPointerMove={(event) => {
          if (dragId.current === event.pointerId) placeCut(event);
          else if (peek && !inspect) moveLoupe(event);
        }}
        onLostPointerCapture={() => {
          dragId.current = null;
        }}
      >
        <div className={styles.grid} aria-hidden="true" />
        <i className={styles.crossA} aria-hidden="true" />
        <i className={styles.crossB} aria-hidden="true" />
        <i className={styles.crossC} aria-hidden="true" />
        <i className={styles.crossD} aria-hidden="true" />
        <div className={styles.object}>
          <Image
            src="/studies/fold-001.webp"
            alt="Eighty chartreuse paper sections twist around an open loop."
            width={1200}
            height={919}
            sizes="(max-width: 720px) 94vw, (max-width: 1500px) 47vw, 680px"
            priority
            unoptimized
            draggable={false}
          />
        </div>
        {(inspect || peek) && (
          <div
            className={inspect ? styles.drawing : styles.loupe}
            aria-hidden="true"
          >
            <Image
              src="/studies/fold-001-drawing.svg"
              width={640}
              height={490}
              alt=""
              unoptimized
              draggable={false}
            />
          </div>
        )}
        {peek && !inspect && (
          <i aria-hidden="true" className={styles.aperture} />
        )}
        {inspect && (
          <span
            className={styles.cutLine}
            aria-hidden="true"
            onAnimationEnd={() => setSweeping(false)}
          />
        )}
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.figureID}>
          <i aria-hidden="true" /> Fold study / 001
        </span>
        <button
          className={styles.inspect}
          aria-expanded={inspect}
          onClick={toggleInspection}
        >
          <span aria-hidden="true">{inspect ? "−" : "+"}</span>
          {inspect ? "Close inspection" : "Inspect fold"}
        </button>
      </figcaption>
      {inspect && (
        <label className={styles.slice} htmlFor="fold-cut">
          Drawing reveal
          <input
            id="fold-cut"
            ref={slider}
            type="range"
            min={0}
            max={100}
            value={cut}
            onChange={(e) => {
              setSweeping(false);
              setCut(Number(e.target.value));
            }}
          />
          <span aria-hidden="true">{cut}%</span>
        </label>
      )}
    </figure>
  );
}
