export function Mark() {
  return (
    <svg className="ab-mark" viewBox="0 0 54 37" fill="none" aria-hidden="true">
      <path fill="currentColor" d="M0 33 17 4h8L8.3 33H0Zm16-7.5 6.2-10.7 5.5 10.7H16Zm10.4-22h14.3c7.7 0 11.7 3.2 10.4 9.2-.6 3.2-3.2 5.6-6.6 6.4 3.1 1.4 4.6 3.7 3.8 7.2-1.1 5-6 7.7-13.1 7.7h-4.1l-3.5-6.9h8.2c3.1 0 4.8-.9 5.2-3 .4-1.8-.8-2.9-3.6-2.9h-7.7l-3.4-6.6h11.4c3 0 4.9-1.1 5.2-3 .3-1.7-1-2.5-3.6-2.5h-10l-2.9-5.6Z" />
    </svg>
  );
}

export function Arrow({ direction = "up-right" }: { direction?: "up-right" | "down" | "right" }) {
  const turn = { "up-right": 0, down: 135, right: 45 }[direction];
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true" style={{ transform: `rotate(${turn}deg)` }}>
      <path d="M4.5 15.5 15 5M5.6 5H15v9.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

