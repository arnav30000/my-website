/**
 * Drives page interactivity from Camera Mode's hand cursor. Dispatches real
 * DOM events at a screen point so JS-based hover/click handlers (React
 * event props, Framer Motion's whileHover/whileTap) respond the same way
 * they would to a mouse — genuine CSS `:hover` can't be faked this way since
 * it's tied to actual hardware pointer state, but click behavior works fine.
 */

// Negative and out of the range a real UA assigns, so it never collides with an actual pointer.
const HAND_POINTER_ID = -99;

const INTERACTIVE_SELECTOR =
  "a,button,[role='button'],input,select,textarea,[data-cursor],[tabindex]:not([tabindex='-1'])";

// Hand tracking is nowhere near mouse-precise, so clicking only what's
// exactly under the cursor makes anything but the largest buttons hard to
// hit. Sampling a small ring around the cursor and snapping to the nearest
// interactive element makes small targets forgivingly clickable.
const HIT_TEST_RADIUS_PX = 26;
const HIT_TEST_SAMPLE_COUNT = 8;

const HOVER_HIGHLIGHT_CLASS = "hand-hover-target";

// Which element currently has the hover-forgiveness highlight — module
// state is safe here since Camera Mode only ever runs one instance at a
// time (see useCameraMode.ts).
let highlightedElement: Element | null = null;

function pointInit(x: number, y: number): PointerEventInit {
  return {
    bubbles: true,
    cancelable: true,
    view: window,
    clientX: x,
    clientY: y,
    pointerId: HAND_POINTER_ID,
    pointerType: "mouse",
    isPrimary: true,
  };
}

/**
 * The exact element under (x, y) if it (or an ancestor) is interactive;
 * otherwise the nearest interactive element found by sampling a ring of
 * points around the cursor, so a near-miss still hits its target.
 */
function findInteractiveTarget(x: number, y: number): Element | null {
  const exact = document.elementFromPoint(x, y);
  const exactInteractive = exact?.closest(INTERACTIVE_SELECTOR);
  if (exactInteractive) return exactInteractive;

  for (let i = 0; i < HIT_TEST_SAMPLE_COUNT; i += 1) {
    const angle = (i / HIT_TEST_SAMPLE_COUNT) * Math.PI * 2;
    const sampleX = x + Math.cos(angle) * HIT_TEST_RADIUS_PX;
    const sampleY = y + Math.sin(angle) * HIT_TEST_RADIUS_PX;
    const interactive = document.elementFromPoint(sampleX, sampleY)?.closest(INTERACTIVE_SELECTOR);
    if (interactive) return interactive;
  }

  return exact;
}

function setHighlight(target: Element | null) {
  if (highlightedElement === target) return;
  highlightedElement?.classList.remove(HOVER_HIGHLIGHT_CLASS);
  target?.classList.add(HOVER_HIGHLIGHT_CLASS);
  highlightedElement = target;
}

/** Clears any lingering hover highlight — call when the hand is lost or Camera Mode turns off. */
export function clearHoverHighlight(): void {
  setHighlight(null);
}

export function dispatchPointerMove(x: number, y: number): void {
  const interactive = findInteractiveTarget(x, y);
  setHighlight(interactive);

  const target = interactive ?? document.elementFromPoint(x, y);
  if (!target) return;
  target.dispatchEvent(new PointerEvent("pointermove", pointInit(x, y)));
  target.dispatchEvent(new MouseEvent("mousemove", pointInit(x, y)));
}

export function dispatchClickAt(x: number, y: number): void {
  const target = findInteractiveTarget(x, y) ?? document.elementFromPoint(x, y);
  if (!target) return;
  const init = pointInit(x, y);
  target.dispatchEvent(new PointerEvent("pointerdown", init));
  target.dispatchEvent(new MouseEvent("mousedown", init));
  target.dispatchEvent(new PointerEvent("pointerup", init));
  target.dispatchEvent(new MouseEvent("mouseup", init));
  target.dispatchEvent(new MouseEvent("click", init));
}
