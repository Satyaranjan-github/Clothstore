import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          DEFAULT: '#E85D04',
          light: '#F48C06',
          pale: '#FFF0E0',
          dark: '#CC4D00',
        },
        brand: {
          black: '#111111',
          dark: '#1A1A1A',
          soft: '#2D2D2D',
          cream: '#FFF8F2',
          gray: '#888888',
          border: '#E5E5E5',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease forwards',
        'slide-in': 'slideIn 0.5s ease forwards',
        'slide-right': 'slideRight 0.4s ease forwards',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      height: {
        nav: '72px',
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(135deg, #E85D04 0%, #F48C06 100%)',
        'dark-gradient': 'linear-gradient(135deg, #111111 0%, #1A1A1A 100%)',
      },
    },
  },
  plugins: [],
}

export default config
