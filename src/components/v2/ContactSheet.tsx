"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { photographyPhotos } from "@/data/interests";
import s from "./People.module.css";

const plateIndices = [3, 7];
const frames = photographyPhotos.length;
const frameNumber = (index: number) => String(index + 1).padStart(2, "0");
const captions: Record<string, string> = {
  "photography-01": "A bird perched between branches of a fruiting tree",
  "photography-02": "A song thrush standing in a sunlit patch of grass",
  "photography-03": "A swan preening with its neck lit against dark water",
  "photography-04": "A swan leaves a wake across ripples of golden light",
  "photography-05": "Water drips from a swan’s beak in the evening light",
  "photography-06": "Light spreading across a hazy sea from the coastline",
  "photography-07": "A rocky coastline and distant hills under a pale sky",
  "photography-08": "A low sun reflecting along the river behind a bridge",
  "photography-09": "A husky looking into the camera indoors",
};

export function ContactSheet() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const currentPhoto = current === null ? null : photographyPhotos[current];

  function openFrame(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !dialog.current?.showModal) return;
    event.preventDefault();
    setCurrent(index);
    dialog.current.showModal();
  }

  function move(step: number) {
    setCurrent((value) => value === null ? 0 : (value + step + frames) % frames);
  }

  return (
    <>
      <div className={s.photoSpread}>
        {plateIndices.map((index) => {
          const photo = photographyPhotos[index];
          return (
            <figure className={s.plate} key={photo.id}>
              <a className={s.photoLink} href={photo.src} onClick={(event) => openFrame(event, index)} aria-label={`Enlarge ${photo.title}`}>
                <Image src={photo.src} alt={captions[photo.id] ?? photo.title} fill sizes={index === plateIndices[0] ? "(max-width: 640px) 90vw, 58vw" : "(max-width: 640px) 62vw, 26vw"} />
                <span aria-hidden="true" className={s.enlarge}>↗</span>
              </a>
              <figcaption><span className={s.frameId}>{frameNumber(index)} / {frameNumber(frames - 1)}</span><span>{photo.title}</span></figcaption>
            </figure>
          );
        })}
      </div>
      <details className={s.photoIndex}>
        <summary><span>Open contact sheet <small>{frames} photographs</small></span><span className={s.twist} aria-hidden="true">+</span></summary>
        <div className={s.thumbs}>{photographyPhotos.map((photo, index) => (
          <a key={photo.id} href={photo.src} onClick={(event) => openFrame(event, index)}>
            <span className={s.thumbnail}><Image src={photo.src} alt="" fill sizes="(max-width: 640px) 38vw, 17vw" /></span>
            <span><small>{frameNumber(index)}</small>{photo.title}</span>
          </a>
        ))}</div>
      </details>
      <dialog ref={dialog} className={s.viewer} aria-label="Photograph viewer" onClose={() => setCurrent(null)} onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
        <div className={s.viewerInner}>
          <div className={s.viewerHeader}><span className={s.kicker}>Camera roll</span><button type="button" onClick={() => dialog.current?.close()} autoFocus>Close <span aria-hidden="true">×</span></button></div>
          {currentPhoto && current !== null && <>
            <div className={s.fullFrame}><Image key={currentPhoto.id} src={currentPhoto.src} fill sizes="(max-width: 640px) 100vw, 85vw" alt={captions[currentPhoto.id] ?? currentPhoto.title} /></div>
            <div className={s.viewerBar}>
              <div aria-live="polite" aria-atomic="true"><span className={s.frameId}>{frameNumber(current)} / {frameNumber(frames - 1)}</span><p>{currentPhoto.title}</p></div>
              <div className={s.viewerNavigation}><button type="button" onClick={() => move(-1)} aria-label="Previous photograph">←</button><button type="button" onClick={() => move(1)} aria-label="Next photograph">→</button></div>
            </div>
          </>}
        </div>
      </dialog>
    </>
  );
}
