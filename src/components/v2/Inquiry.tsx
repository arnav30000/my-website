"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { buildInquiry } from "./inquiryData";
import type { InquiryFields } from "./inquiryData";
import s from "./People.module.css";

export function BriefLink() {
  return (
    <a className={s.startBrief} href="#project-brief" onClick={() => {
      const disclosure = document.getElementById("project-brief")?.closest("details");
      if (disclosure) disclosure.open = true;
    }}>Start a project brief <span aria-hidden="true">↓</span></a>
  );
}

export function Inquiry({ email }: { email: string }) {
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFields, string>>>({});
  const [draft, setDraft] = useState<ReturnType<typeof buildInquiry> | null>(null);
  const draftBlock = useRef<HTMLDivElement>(null);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (key: string) => String(fields.get(key) ?? "");
    const result = buildInquiry({
      name: value("name"), email: value("email"), kind: value("kind"),
      description: value("description"), timeline: value("timeline"), website: value("website"),
    }, email);
    setErrors(result.errors);
    const [invalidField] = Object.keys(result.errors);
    if (invalidField) {
      setDraft(null);
      const field = form.elements.namedItem(invalidField);
      if (field instanceof HTMLElement) requestAnimationFrame(() => field.focus());
      return;
    }
    setDraft(result);
    requestAnimationFrame(() => draftBlock.current?.focus());
  }

  function errorProps(key: keyof InquiryFields) {
    return { "aria-invalid": errors[key] ? true : undefined, "aria-describedby": errors[key] ? `brief-${key}-error` : undefined };
  }
  function message(key: keyof InquiryFields) {
    return errors[key] && <small className={s.error} id={`brief-${key}-error`}>{errors[key]}</small>;
  }

  return (
    <details className={s.inquiry}>
      <summary><span>Start a project brief</span><span className={s.twist} aria-hidden="true">+</span></summary>
      <p id="project-brief" tabIndex={-1}>Prepare a short email draft. You’ll review and send it in your own email app.</p>
      <form action={`mailto:${email}`} method="post" encType="text/plain" ref={(form) => { if (form) form.noValidate = true; }} onSubmit={prepare} onChange={() => setDraft(null)}>
        <div className={s.field}>
          <label htmlFor="brief-name">Your name</label>
          <input id="brief-name" name="name" autoComplete="name" maxLength={70} required {...errorProps("name")} />
          {message("name")}
        </div>
        <div className={s.field}>
          <label htmlFor="brief-email">Reply email <small>Optional</small></label>
          <input type="email" id="brief-email" name="email" autoComplete="email" maxLength={150} {...errorProps("email")} />
          {message("email")}
        </div>
        <div className={s.field}>
          <label htmlFor="brief-kind">Project type</label>
          <select name="kind" id="brief-kind" defaultValue="">
            <option value="">Still exploring</option><option>Website or digital experience</option><option>Web application or internal tool</option><option>Interactive prototype or game</option><option>Something else</option>
          </select>
        </div>
        <div className={s.field}>
          <label htmlFor="brief-description">What would you like to build?</label>
          <textarea id="brief-description" name="description" rows={4} maxLength={850} minLength={10} required {...errorProps("description")} />
          {message("description")}
        </div>
        <div className={s.field}>
          <label htmlFor="brief-timeline">Timing <small>Optional</small></label>
          <input id="brief-timeline" name="timeline" maxLength={100} />
        </div>
        <label hidden aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <button type="submit" className={s.briefButton}>Prepare email draft <span aria-hidden="true">→</span></button>
      </form>
      {draft && <div className={s.prepared} tabIndex={-1} ref={draftBlock}>
        <strong>Your draft is ready.</strong>
        <a className={s.textLink} href={draft.href}>Open in email app <span aria-hidden="true">↗</span></a>
        <details><summary>View or copy draft</summary><p>Send this text to {email}.</p><textarea aria-label="Prepared email text" readOnly rows={7} value={draft.draft} onFocus={(event) => event.currentTarget.select()} /></details>
      </div>}
    </details>
  );
}
