/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        falas: {
          green: "#007A3D",
          red: "#CE1126",
          black: "#000000",
          white: "#FFFFFF",
          gray: "#1f2937"
        }
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Inter', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};
