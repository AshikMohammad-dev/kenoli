import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        burgundy: "#5C1025",
        wine: "#801D35",
        darkburgundy: "#300B17",
        champagne: "#C6A46C",
        ivory: "#FAF7F2",
        blush: "#F3E5E7",
        charcoal: "#211B1D"
      }
    }
  },
  plugins: []
};

export default config;
