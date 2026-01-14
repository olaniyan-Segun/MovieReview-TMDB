/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],  theme: {
    extend: {
      colors: {
        'primary': '#f43f5e',
        'primary-deep': '#d71838',
      }
    },
  },
  plugins: [],
}

