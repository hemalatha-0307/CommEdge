/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'soft-green': '#bbf7d0',
        'pastel-orange': '#fed7aa',
        'calm-blue': '#bae6fd',
        'muted-yellow': '#fef08a',
        'off-white': '#fdfdfd',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
