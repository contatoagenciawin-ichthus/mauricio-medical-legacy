import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FDFBF7",
        ink: "#1A2C35",
        sage: "#8da399",
        gold: "#C5A065",
        clay: "#A65D48", // Terracota (Terra/Barro)
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-lato)", "sans-serif"],
      },
      spacing: {
        "32": "8rem",
        "40": "10rem",
      },

      /**
       * ✅ Typography plugin (prose)
       * Justifica parágrafos e listas por padrão nos conteúdos.
       * Isso evita depender de classes no JSX e ganha da regra default do plugin.
       */
      typography: {
        DEFAULT: {
          css: {
            p: {
              textAlign: "justify",
            },
            li: {
              textAlign: "justify",
            },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
