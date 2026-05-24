/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        ink: {
          50:  '#f4f4f0',
          100: '#e8e8e0',
          200: '#d0d0c2',
          300: '#b0b09a',
          400: '#888872',
          500: '#666652',
          600: '#4a4a38',
          700: '#333325',
          800: '#1e1e14',
          900: '#0f0f09',
        },
        amber: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        rust: {
          400: '#e07040',
          500: '#c85a28',
          600: '#a84420',
        },
      },
      boxShadow: {
        'hard': '3px 3px 0px 0px rgba(0,0,0,0.8)',
        'hard-sm': '2px 2px 0px 0px rgba(0,0,0,0.8)',
      },
    },
  },
  plugins: [],
}
