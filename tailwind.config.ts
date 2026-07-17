import type { Config } from "tailwindcss";

/**
 * TLC brand system.
 * Accent (azure) is deliberately scarce: it marks equity values and primary
 * actions only, so it never reads as promotional.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#052D4A",
          900: "#02182A",
          800: "#052D4A",
          700: "#0A3E63",
          600: "#12547F",
          500: "#1D6C9E",
        },
        azure: {
          DEFAULT: "#03A9E7",
          600: "#0289BC",
          500: "#03A9E7",
          400: "#38BFF0",
          200: "#A5E2F8",
          50: "#EAF7FE",
        },
        surface: "#F7F8FA",
        graphite: "#1A1A1A",
        slateish: "#6B7280",
        hairline: "#E7EAEF",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      fontSize: {
        // Fluid editorial scale — clamp keeps headings composed on every breakpoint.
        "display-xl": ["clamp(2.5rem, 4.6vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 5.2vw, 4.75rem)", { lineHeight: "1.0", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.875rem, 3.6vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-sm": ["clamp(1.5rem, 2.4vw, 2.125rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        "numeric-xl": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        eyebrow: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.22em" }],
      },
      spacing: {
        section: "clamp(6rem, 12vh, 11rem)",
        gutter: "clamp(1.25rem, 5vw, 6rem)",
      },
      maxWidth: {
        shell: "88rem",
        prose: "34rem",
      },
      borderRadius: {
        card: "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(5, 45, 74, 0.04), 0 12px 32px -12px rgba(5, 45, 74, 0.14)",
        lift: "0 2px 4px rgba(5, 45, 74, 0.05), 0 28px 60px -20px rgba(5, 45, 74, 0.22)",
        panel: "0 40px 90px -30px rgba(5, 45, 74, 0.35)",
      },
      transitionTimingFunction: {
        // Calm, no overshoot. Motion should settle, never bounce.
        calm: "cubic-bezier(0.22, 1, 0.36, 1)",
        glide: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        "fade-rise": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "sheen-drift": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(0,-1.5%,0) scale(1.04)" },
        },
        // Track holds two copies of the list; -50% lands exactly on the seam.
        marquee: {
          from: { transform: "translate3d(0,0,0)" },
          to: { transform: "translate3d(-50%,0,0)" },
        },
      },
      animation: {
        "fade-rise": "fade-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "sheen-drift": "sheen-drift 18s cubic-bezier(0.45, 0, 0.55, 1) infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
