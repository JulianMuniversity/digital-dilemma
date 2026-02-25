/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',
        surface: '#1e293b',
        'surface-light': '#334155',
        'text-primary': '#f1f5f9',
        'text-secondary': '#94a3b8',
        'accent-blue': '#3b82f6',
        'accent-green': '#10b981',
        'accent-amber': '#f59e0b',
        'accent-red': '#ef4444',
        'accent-purple': '#8b5cf6',
        democracy: '#3b82f6',
        techno: '#10b981',
        dark: '#ef4444',
      },
    },
  },
  plugins: [],
}
