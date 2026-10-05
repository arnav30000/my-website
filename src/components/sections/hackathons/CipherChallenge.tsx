"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import styles from "./CipherChallenge.module.css";

const ANSWER = "PRIVACY MATTERS";
const CIPHERTEXT = "WYPCHJF THAALYZ";
type Result = "idle" | "empty" | "incorrect" | "correct";

function normalizeAnswer(value: string) {
  return value.trim().replace(/\s+/g, " ").toUpperCase();
}

export function CipherChallenge({ reducedMotion }: { reducedMotion: boolean }) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<Result>("idle");
  const [showHint, setShowHint] = useState(false);
  const solved = result === "correct";
  const invalid = result === "empty" || result === "incorrect";

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = normalizeAnswer(answer);
    setResult(!normalized ? "empty" : normalized === ANSWER ? "correct" : "incorrect");
  }

  function reset() {
    setAnswer("");
    setResult("idle");
    setShowHint(false);
    inputRef.current?.focus({ preventScroll: true });
  }

  return (
    <div className={styles.challenge} data-reduced-motion={reducedMotion} data-solved={solved}>
      <div className={styles.lesson}>
        <h3 className={styles.heading}>Let’s try<br />one challenge.</h3>
        <p className={styles.intro}>Two words, hiding in plain sight.<br />Can you find the message?</p>

        <div className={styles.instructions} id={`${id}-instructions`}>
          <p className={styles.key}>The key is <strong>7.</strong></p>
          <p>This is a Caesar cipher. Move each letter <strong>back 7 places</strong> in the alphabet. Go past A? Wrap around to Z. Keep the space.</p>
          <div className={styles.example} aria-label="For example, H becomes A, and A wraps around to T.">
            <span aria-hidden="true">H <i>→</i> A</span>
            <span aria-hidden="true">A <i>→</i> T</span>
          </div>
        </div>
      </div>

      <div className={styles.puzzle}>
        <p className={styles.messageLabel}>{solved ? "Message decoded" : "The hidden message"}</p>
        <p className={styles.ciphertext} aria-label={`${solved ? "Decoded" : "Encrypted"} message: ${solved ? ANSWER : CIPHERTEXT}`}>
          {(solved ? ANSWER : CIPHERTEXT).split(" ").map((word) => <span className={styles.cipherWord} key={word}>{word}</span>)}
        </p>

        <form onSubmit={checkAnswer} className={styles.form} noValidate>
          <label className={styles.answerLabel} htmlFor={`${id}-answer`}>Your decoded message</label>
          <div className={styles.answerRow} data-invalid={invalid}>
            <input
              ref={inputRef}
              id={`${id}-answer`}
              value={answer}
              onChange={(event) => { setAnswer(event.target.value); setResult("idle"); }}
              placeholder="What does it say?"
              aria-describedby={`${id}-instructions ${id}-feedback`}
              aria-invalid={invalid || undefined}
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              maxLength={100}
            />
            <button type="submit" className={styles.checkButton} aria-label="Check answer">
              <span>Check answer</span><span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className={styles.feedback} id={`${id}-feedback`} role="status" aria-live="polite" aria-atomic="true" data-result={result}>
            {result === "empty" && <p>Type your decoded message first.</p>}
            {result === "incorrect" && <p>Not quite. Count back 7 for each letter, and keep the space between the words.</p>}
            {solved && <p className={styles.success}><span className={styles.checkmark} aria-hidden="true">✓</span><span>You got it. Privacy matters.</span></p>}
          </div>

          <div className={styles.secondaryActions}>
            {solved ? (
              <button type="button" onClick={reset} className={styles.textButton}>Try again <span aria-hidden="true">↻</span></button>
            ) : (
              <button type="button" onClick={() => setShowHint((value) => !value)} className={styles.textButton} aria-expanded={showHint} aria-controls={`${id}-hint`}>
                {showHint ? "Hide hint" : "A small hint?"}<span aria-hidden="true">{showHint ? "−" : "+"}</span>
              </button>
            )}
          </div>
          <p className={styles.hint} id={`${id}-hint`} hidden={!showHint || solved}>Start with W: V, U, T, S, R, Q, P. Your first letter is P.</p>
        </form>
      </div>
    </div>
  );
}
