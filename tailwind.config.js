/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        turf: '#2ECC71',
        deep: '#1A7A42',
        'dark-field': '#0A0F0A',
        'pitch-black': '#050805',
        'field-gray': '#141A14',
        chalk: '#F0F5F0',
        gold: '#D4AF37',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        heading: ['Rajdhani', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        accent: ['"Barlow Condensed"', 'sans-serif'],
        quote: ['"Cormorant Garamond"', 'serif'],
      },
      animation: {
        float: 'float 3s ease-in-out infinite alternate',
        radar: 'radar 3.6s ease-in-out infinite',
        drift: 'drift 16s linear infinite',
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px)' },
          '100%': { transform: 'translateY(-6px)' },
        },
        radar: {
          '0%, 100%': { transform: 'scale(0.8)', opacity: '0.35' },
          '50%': { transform: 'scale(1.45)', opacity: '1' },
        },
        drift: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(18px, -14px, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
      },
      boxShadow: {
        turf: '0 0 30px rgba(46, 204, 113, 0.18)',
        'turf-strong': '0 0 24px rgba(46, 204, 113, 0.5)',
        panel: '0 28px 80px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
