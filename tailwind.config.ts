import type { Config } from "tailwindcss";

/**
 * TLC brand system.
 *
 * Every colour is sampled from something TLC already owns: marigold, blue and
 * teal from the facets of the logo, sky from Dexter's shirt, ink from the
 * logo's navy facet. Marigold is the field colour; ink is the action colour.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#14203A", soft: "#4B566C" },
        night: { DEFAULT: "#101B33", raised: "#1B2947", line: "#33415F" },
        marigold: { DEFAULT: "#FFC940", deep: "#F7B928", pale: "#FFF3D1" },
        sky: { DEFAULT: "#DCEAF9", deep: "#BBD6F2" },
        line: "#D5DBE6",
        link: "#1559B0",
        // The home's 100 windows. Amber is meant to outshine the others.
        tower: { loan: "#3F86E0", cpf: "#2FA893", cash: "#FFC940", cushion: "#2A395A" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Dexter's margin notes on the building, and nothing else.
        pen: ["var(--font-pen)", "cursive"],
      },
      fontSize: {
        hero: ["clamp(1.8rem, 1.1rem + 4.1vw, 4.5rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        title: ["clamp(1.875rem, 1.45rem + 1.9vw, 3.25rem)", { lineHeight: "1.06", letterSpacing: "-0.03em" }],
      },
      maxWidth: { shell: "76rem" },
      borderRadius: { card: "1.25rem", control: "0.75rem" },
      boxShadow: { card: "0 18px 40px -18px rgba(90, 58, 0, 0.45)" },
      keyframes: {
        step: {
          from: { opacity: "0", transform: "translateX(14px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: { step: "step 0.28s ease-out" },
    },
  },
  plugins: [],
};

export default config;
