"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow, Mark } from "./Mark";

const pages = [
  { label: "Work", href: "/#work", detail: "Selected projects" },
  { label: "About", href: "/#about", detail: "Experience & education" },
  { label: "Lab", href: "/#lab", detail: "Interactive studies" },
  { label: "Contact", href: "/#contact", detail: "Get in touch" },
  { label: "Beyond the screen", href: "/#beyond", detail: "Photography & films" },
  { label: "Services", href: "/#services", detail: "Work with me" },
  { label: "Download CV", href: "/resume.pdf", detail: "PDF" },
];

export default function SiteHeader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const indexButton = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const open = useCallback(() => {
    if (dialog.current?.open) return;
    setQuery("");
    dialog.current?.showModal();
    dialog.current?.querySelector("input")?.focus();
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const results = pages.filter(page => (page.label + page.detail).toLowerCase().includes(query.toLowerCase().trim()));
  return (
    <>
      <header className="masthead">
        <div className="shell masthead-inner">
          <a className="signature" href="/" aria-label="Arnav Bhushan, homepage"><Mark /><span>Arnav Bhushan</span></a>
          <nav aria-label="Primary" className="top-links">
            {pages.slice(0, 4).map(page => <a href={page.href} key={page.href}>{page.label}</a>)}
          </nav>
          <div className="masthead-tools">
            <a className="cv-link" href="/resume.pdf" download="Arnav-Bhushan-CV.pdf">CV <Arrow direction="down" /></a>
            <button className="index-trigger" ref={indexButton} onClick={open} aria-label="Open quick index" aria-haspopup="dialog" title="Quick index (⌘ or Ctrl + K)">
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.5" /><path d="m12.5 12.5 4.5 4.5" stroke="currentColor" strokeWidth="1.5"/></svg>
            </button>
          </div>
        </div>
      </header>
      <dialog ref={dialog} className="quick-index" aria-labelledby="index-title" onClick={event => { if (event.target === dialog.current) dialog.current.close(); }} onClose={() => indexButton.current?.focus({ preventScroll: true })}>
        <div className="index-interior" onKeyDown={event => {
          const links = Array.from(dialog.current?.querySelectorAll<HTMLAnchorElement>("li a") ?? []);
          const pos = links.indexOf(document.activeElement as HTMLAnchorElement);
          if (links.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
            event.preventDefault();
            const next = event.key === "ArrowDown" ? (pos + 1) % links.length : (pos <= 0 ? links.length - 1 : pos - 1);
            links[next].focus();
          } else if (event.key === "Enter" && event.target instanceof HTMLInputElement) {
            links[0]?.click();
          }
        }}>
          <header><h2 id="index-title">Quick index</h2><button type="button" onClick={() => dialog.current?.close()} aria-label="Close quick index">Esc</button></header>
          <label className="sr-only" htmlFor="index-search">Filter destinations</label>
          <input id="index-search" type="search" placeholder="Find a section…" value={query} onChange={event => setQuery(event.target.value)} autoComplete="off" />
          <ul>{results.map(page => <li key={page.href}><a href={page.href} download={page.href.endsWith(".pdf") ? "Arnav-Bhushan-CV.pdf" : undefined} onClick={() => dialog.current?.close()}>{page.label}<small>{page.detail}</small></a></li>)}</ul>
          {!results.length && <p role="status">No matching sections.</p>}
        </div>
      </dialog>
    </>
  );
}

