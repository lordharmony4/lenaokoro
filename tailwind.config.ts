import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: { DEFAULT: "#f7f4ef", deep: "#ede7dd", line: "#d9d1c4" },
        ink: { DEFAULT: "#1f1c19", soft: "#6b645c" },
        clay: { DEFAULT: "#b07d5a", dark: "#8f6143" },
        sage: { DEFAULT: "#7d8a6c", pale: "#dfe4d4", mid: "#cdd5bd", deep: "#2f3b2f" },
        blush: { DEFAULT: "#ecdccf", deep: "#d9bfa9" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { eyebrow: "0.18em" },
      keyframes: { marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-100%)" } } },
      animation: { marquee: "marquee 40s linear infinite" },
      maxWidth: { page: "76rem" },
    },
  },
  plugins: [],
};

export default config;
