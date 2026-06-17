/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0a0e17',
        surface: '#121826',
        surfaceHover: '#1c2438',
        primary: '#3b82f6',
        primaryHover: '#2563eb',
        danger: '#ef4444',
        warning: '#f59e0b',
        success: '#10b981',
        textMain: '#f8fafc',
        textMuted: '#94a3b8',
        border: '#1e293b'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
