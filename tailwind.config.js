/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  corePlugins: {
    preflight: false
  },
  theme: {
    extend: {
      colors: {
        charcoal: {
          page: '#1C1B22',
          surface: '#26252E',
          border: '#33313D'
        },
        purple: {
          dark: '#6E5A86',
          main: '#8F7BA6',
          light: '#B9A8CC'
        },
        gold: {
          main: '#D4AF37',
          light: '#E6C76A'
        },
        text: {
          main: '#F3F0F7',
          muted: '#A9A4B5'
        }
      }
    }
  },
  plugins: []
};
