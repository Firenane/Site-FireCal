import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        fire: {
          400: "#ff8d4a",
          500: "#ff6b2e",
          600: "#e84b13"
        }
      },
      boxShadow: {
        glow: "0 0 45px rgba(255, 107, 46, 0.35)"
      }
    }
  },
  plugins: []
} satisfies Config;
