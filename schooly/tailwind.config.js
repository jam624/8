/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        green: {
          DEFAULT: '#0E6B4A',
          dark: '#0A5138',
          deep: '#073A28',
          light: '#EAF3EF',
          mid: '#CDE2D7',
        },
        blue: { DEFAULT: '#3457A6', light: '#E9EDF7' },
        amber: { DEFAULT: '#A16118', light: '#F7EFE1' },
        red: { DEFAULT: '#B8433A', light: '#F7E9E7' },
        purple: { DEFAULT: '#584C86', light: '#ECEAF4' },
        cyan: { DEFAULT: '#39707A', light: '#E7F0F1' },
        ink: {
          DEFAULT: '#1F2430',
          soft: '#4A5163',
          faint: '#8890A0',
        },
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        lg: '10px',
        xl: '14px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(16,24,40,.05)',
        DEFAULT: '0 1px 3px rgba(16,24,40,.06), 0 1px 2px rgba(16,24,40,.04)',
        md: '0 4px 10px -2px rgba(16,24,40,.06), 0 2px 4px -2px rgba(16,24,40,.04)',
        lg: '0 10px 20px -6px rgba(16,24,40,.08), 0 4px 8px -4px rgba(16,24,40,.04)',
        xl: '0 16px 32px -10px rgba(16,24,40,.12)',
      },
      width: {
        sidebar: '264px',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(.4,0,.2,1)',
      },
    },
  },
  plugins: [],
}
