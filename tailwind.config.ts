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
        perfectorGold: '#C3932F', // Rich Gold extracted from the star
        perfectorNavy: '#11233F', // The deep Navy Blue from the text
        perfectorDark: '#0A1120', // A very deep navy for the main background
        perfectorText: '#F0F4F8', // Crisp, cool white for readable text
      },
    },
  },
  plugins: [],
};
export default config;