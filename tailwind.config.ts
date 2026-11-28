import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { royal: { DEFAULT: "#1D4ED8", dark: "#1E3A8A" } } } }, plugins: [] };
export default config;