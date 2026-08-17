/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          950: '#1f0408',
          900: '#380a11',
          800: '#520e1a',
          700: '#6c1322',
          600: '#8c1a2d',
          500: '#a82439',
          400: '#c53b52',
          300: '#db6a7e',
        },
        cream: {
          50: '#FDFBF7',
          100: '#FAF5EE',
          200: '#F4ECE1',
          300: '#EBDDCB',
          400: '#DEC9B0',
          500: '#CBB090',
        },
        gold: {
          50: '#FCF9EE',
          100: '#F8F1D5',
          200: '#F1E0A4',
          300: '#E8CC6F',
          400: '#DEB73E',
          500: '#D4AF37',
          600: '#B89222',
          700: '#937318',
          800: '#755915',
          900: '#5F4613',
        },
        blush: {
          50: '#FAF4F2',
          100: '#F5E8E4',
          200: '#EBD4CD',
          300: '#DCB9AE',
          400: '#C9998B',
        },
        pearl: '#F8F6F0',
      },
      fontFamily: {
        arabic: ['Amiri', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        script: ['"Alex Brush"', 'cursive'],
        marcellus: ['Marcellus', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #ECC86E 0%, #D4AF37 50%, #A67C1E 100%)',
        'gold-foil': 'linear-gradient(135deg, #FDF7E7 0%, #D4AF37 35%, #FBF3D5 70%, #AA8222 100%)',
        'burgundy-gradient': 'linear-gradient(180deg, #380a11 0%, #200408 100%)',
        'cream-radial': 'radial-gradient(ellipse at top, #FFFDF9 0%, #FAF5EE 60%, #F3EBE0 100%)',
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(56, 10, 17, 0.15)',
        'luxury-lg': '0 30px 60px -20px rgba(56, 10, 17, 0.25)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.35)',
        'seal': '0 12px 30px rgba(45, 6, 12, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.2), inset 0 -3px 6px rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s infinite linear',
        'bounce-subtle': 'bounceSubtle 2s infinite ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.03)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      }
    },
  },
  plugins: [],
}
