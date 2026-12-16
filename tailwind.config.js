/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        brand: ['Syne', 'Inter', 'sans-serif'],
      },
      colors: {
        surface: {
          light: '#F8FAFC',
          dark: '#07090E',
        },
        card: {
          light: '#FFFFFF',
          dark: '#0E121B',
        },
      },
    },
  },
  plugins: [],
};
