/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gray: {
          800: '#1f2937',
          700: '#374151',
          400: '#9ca3af',
          300: '#d1d5db'
        }
      }
    },
  },
  plugins: [],
}

