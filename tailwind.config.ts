import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Digital Genome palette — near-black + navy undertone, restrained glow
        void: "#03050A",
        panel: "#070B14",
        ink: "#ECE9E1",
        muted: "#8D95AC",
        line: "rgba(140,160,255,0.13)",
        neon: {
          cyan: "#2FD8F0",
          blue: "#4C7DFF",
          violet: "#8B6BFF",
          magenta: "#FF5FD2",
          lime: "#6EE7A8",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(76,125,255,0.25), 0 0 40px -8px rgba(47,216,240,0.35)",
        "glow-soft": "0 0 60px -20px rgba(139,107,255,0.5)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(120,140,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(120,140,255,0.06) 1px, transparent 1px)",
        "neon-gradient":
          "linear-gradient(120deg, #2FD8F0 0%, #4C7DFF 45%, #8B6BFF 100%)",
      },
      keyframes: {
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "border-flow": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      animation: {
        "spin-slow": "spin-slow 24s linear infinite",
        float: "float 6s ease-in-out infinite",
        "border-flow": "border-flow 6s ease infinite",
        blink: "blink 1.1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
