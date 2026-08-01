/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          100: '#fffbeb',
          200: '#fef3c7',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        champagne: {
          400: '#f3e5ab',
          500: '#e6c875',
          600: '#c5a059',
        },
        emerald: {
          850: '#07241e',
          900: '#041c17',
          950: '#02120e',
        },
        obsidian: {
          800: '#111726',
          900: '#090d16',
          950: '#04060c',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 30px -5px rgba(250, 204, 21, 0.35)',
        'glow-gold-lg': '0 0 70px -10px rgba(250, 204, 21, 0.5)',
        'glow-emerald': '0 0 40px -5px rgba(4, 28, 23, 0.6)',
        'luxury': '0 30px 60px -15px rgba(0, 0, 0, 0.25)',
        'luxury-dark': '0 30px 60px -15px rgba(0, 0, 0, 0.9)',
      },
      backgroundImage: {
        'gold-shimmer': 'linear-gradient(135deg, #fef3c7 0%, #facc15 50%, #ca8a04 100%)',
        'emerald-obsidian': 'linear-gradient(135deg, #07241e 0%, #04060c 100%)',
        'mesh-glow': 'radial-gradient(at 50% 0%, rgba(250, 204, 21, 0.15) 0px, transparent 75%)',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'marquee-reverse': 'marquee-reverse 25s linear infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'border-spin': 'borderSpin 4s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: 0.4, transform: 'scale(1)' },
          '50%': { opacity: 0.8, transform: 'scale(1.05)' },
        },
        borderSpin: {
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
