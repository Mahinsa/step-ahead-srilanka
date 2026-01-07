import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // StepAhead Sri Lanka Primary Colors
        "brand-blue": "#30718A",
        "brand-light": "#4a90a4",
        "dark-blue": "#1D3557",
        "red-accent": "#E63946",
        "tealish-blue": "#2A628F",
      },
    },
  },
  plugins: [],
};
export default config;
