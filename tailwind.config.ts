import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', md: '2rem' },
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        night: {
          DEFAULT: '#0E0B1A',
          800: '#16112A',
          700: '#1F1838',
          600: '#2A2148',
        },
        brand: {
          DEFAULT: '#7C3AED',
          dark: '#6D28D9',
        },
        lilac: '#A78BFA',
        sun: '#FACC15',
        aqua: '#22D3EE',
      },
      fontFamily: {
        display: ['"Baloo 2 Variable"', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['"Nunito Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
} satisfies Config
