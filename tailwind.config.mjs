/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // fontFamily: {
      //   poppins: ['var(--font-poppins)']
      // },
      colors: {
        grey: {
          800: '#18141c',
          900: '#120f16'
        },
        yellow: {
          400: '#FEDE00',
        }
      },
      backgroundImage: {
        heropattern: "url(/herobgc.jpg)",
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'hat-drop': {
          '0%': { opacity: '0', transform: 'translateY(-24px) rotate(-40deg)' },
          '70%': { opacity: '1', transform: 'translateY(2px) rotate(-18deg)' },
          '100%': { opacity: '1', transform: 'translateY(0) rotate(-22deg)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        'fade-in': 'fade-in 1.2s ease-out both',
        'hat-drop': 'hat-drop 0.8s ease-out 0.3s both',
      },
    },
    plugins: [],
  }
}