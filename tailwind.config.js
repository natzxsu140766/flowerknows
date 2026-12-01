/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sky: {
          soft: '#B9D9ED',
          mist: '#DCEEF8',
        },
        blush: {
          soft: '#F5DDE8',
          deep: '#E9AFC9',
        },
        lavender: {
          soft: '#DCD4F0',
          deep: '#B9ABDE',
        },
        navy: {
          DEFAULT: '#263B59',
          soft: '#41577A',
        },
        cream: '#FFF9F5',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px -12px rgba(38, 59, 89, 0.18)',
        lift: '0 24px 60px -16px rgba(38, 59, 89, 0.28)',
        card: '0 6px 24px -8px rgba(38, 59, 89, 0.14)',
      },
      keyframes: {
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-24px) rotate(6deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'float-y': 'floatY 5s ease-in-out infinite',
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        shimmer: 'shimmer 3.5s linear infinite',
        'fade-up': 'fadeUp 0.8s ease-out both',
        'fade-in': 'fadeIn 0.8s ease-out both',
        'spin-slow': 'spinSlow 24s linear infinite',
      },
    },
  },
  plugins: [],
};
