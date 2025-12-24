/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-primary': '#0B0E14',
        'dark-secondary': '#121826',
        'dark-card': '#1A1F2E',
        'accent-blue': '#4B7BFF',
        'text-primary': '#FFFFFF',
        'text-secondary': '#A0AEC0',
        'accent-yellow': '#FFD700',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '12px',
      },
    },
  },
  plugins: [],
}
