import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        bebas: ["var(--font-bebas)"],
        dm: ["var(--font-dm-sans)"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      colors: {
        bg: "#0d0f14",
        surface: "#151820",
        surface2: "#1c2030",
        border: "#252a3a",
        accent: "#5ce6b0",
        blue: "#4f9eff",
        red: "#ff6b6b",
        yellow: "#ffd166",
        purple: "#c084fc",
        muted: "#6b7494",
        dim: "#3d4460",
      },
    },
  },
  plugins: [],
};
export default config;
