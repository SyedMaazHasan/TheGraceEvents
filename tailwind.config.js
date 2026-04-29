/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A24B',
          light: '#E8C987',
          dark: '#8C6E2F',
          deep: '#5A4519',
        },
        ink: {
          DEFAULT: '#0A0907',
          900: '#0A0907',
          800: '#141210',
          700: '#1C1A17',
          600: '#26221C',
        },
        cream: '#F6EFE3',
        rose: '#C97B6E',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      animation: {
        'shimmer': 'shimmer 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(201,162,75,0.5)' },
          '50%': { boxShadow: '0 0 28px 6px rgba(201,162,75,0.35)' },
        },
      },
    },
  },
  plugins: [],
};
