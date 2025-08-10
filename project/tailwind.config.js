/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        raksha: {
          pink: {
            50: '#fef7f7',
            100: '#feeaea', 
            200: '#fdd8db',
            300: '#f8bcc0',
            400: '#f28b93',
            500: '#ea5a6b',
            600: '#d73d52',
            700: '#b52d42',
            800: '#972a3e',
            900: '#80293c',
          },
          gold: {
            50: '#fffbeb',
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
          ivory: {
            50: '#fffbeb',
            100: '#fef3c7',
            200: '#fde8a7',
            300: '#fdd888',
            400: '#fbc869',
            500: '#f9b84a',
            600: '#f7a82b',
            700: '#d6890c',
            800: '#b56a08',
            900: '#944b04',
          }
        }
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'slide-in-right': 'slide-in-right 0.7s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        'slide-in-right': {
          '0%': {
            opacity: '0',
            transform: 'translateX(20px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)'
          }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
};