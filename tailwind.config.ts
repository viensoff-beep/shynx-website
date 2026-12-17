import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#080808", paper: "#f1eee7", mute: "#8d8b86" },
    fontFamily: { sans: ["'Instrument Sans'", "system-ui", "sans-serif"], serif: ["'Instrument Serif'", "Georgia", "serif"] },
  } },
  plugins: [],
};
export default config;
