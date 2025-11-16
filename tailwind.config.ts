import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(240, 10%, 4%)",
        surface: "hsl(240, 10%, 8%)",
        accent: "hsl(45, 95%, 55%)",
        primary: "hsl(280, 85%, 60%)",
      },
      borderRadius: {
        lg: "16px",
        md: "10px",
        sm: "6px",
      },
      spacing: {
        sm: "8px",
        md: "12px",
        lg: "20px",
      },
      boxShadow: {
        card: "0 8px 24px hsla(280, 85%, 60%, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
