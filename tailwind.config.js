/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'jungle-black': '#0B0F0C',
        'moss-shadow': '#141A15',
        'bone-white': '#EAEFE6',
        'mud-gray': '#8E948C',
        'wild-green': '#00C853',
        'toxic-leaf': '#1AFF64',
        'dark-canopy': '#0E3F28',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'fog-overlay': 'linear-gradient(to bottom, transparent 0%, rgba(11, 15, 12, 0.8) 100%)',
      }
    },
  },
  plugins: [],
}
