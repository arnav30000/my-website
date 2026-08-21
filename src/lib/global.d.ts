import type Lenis from "lenis";

export {};

declare global {
  interface Window {
    __lenisActive?: boolean;
    __lenis?: Lenis;
  }
}
