/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#14261E',
        'brand-emerald': '#1E3D2F',
        'brand-gold': '#C6934B',
        'brand-gold-hover': '#B38038',
        'brand-cream': '#F9F7F2',
        'brand-sand': '#EFECE6'
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(20, 38, 30, 0.08)',
        card: '0 18px 40px -15px rgba(20, 38, 30, 0.16)'
      }
    }
  },
  plugins: []
};
