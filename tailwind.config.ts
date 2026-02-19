import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6f6ef",
          100: "#ecead7",
          500: "#8a7b4b",
          600: "#76683f",
          700: "#5f5232",
          900: "#2f2919"
        },
        accent: {
          500: "#0f766e",
          600: "#0b5f5a"
        }
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Lato", "sans-serif"]
      },
      boxShadow: {
        card: "0 20px 40px -24px rgba(26, 17, 4, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
