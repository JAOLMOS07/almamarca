import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        crema: "#FAF6F0",
        arena: "#EFE6D8",
        arenaDark: "#E3D5C1",
        tinta: "#3D3733",
        tintaSuave: "#6F665E",
        acento: "#C98B6B",
        acentoSuave: "#E8C9B6",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        suave: "0 4px 24px -8px rgba(61, 55, 51, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
