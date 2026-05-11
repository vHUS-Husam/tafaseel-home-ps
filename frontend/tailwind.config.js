/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FAF7F2',
          100: '#F5EFE6',
          200: '#EBDFCC',
          300: '#D4B896',
          400: '#B8945F',
          500: '#8B6914',
          600: '#6B5010',
          700: '#4A370B',
          800: '#2E2207',
          900: '#1A1304',
        },
        gold: {
          400: '#D4AF37',
          500: '#C5A028',
          600: '#B08D1E',
        },
        cream: '#FAF7F2',
        dark: '#1A1A1A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        arabic: ['Noto Sans Arabic', 'Tahoma', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
