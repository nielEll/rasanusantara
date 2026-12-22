/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F4ECDD',
        paper: '#FAF5EA',
        sand: '#E7D8C1',
        ink: '#24150E',
        cacao: '#3A2417',
        clay: '#A64327',
        ember: '#D96C2C',
        olive: '#5C6347',
        sage: '#88906F',
        muted: '#77685C',
        line: '#D8C8B3',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans Variable"', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
        wideish: '0.12em',
      },
      maxWidth: {
        page: '1440px',
      },
      boxShadow: {
        soft: '0 24px 60px -32px rgba(36, 21, 14, 0.35)',
        card: '0 18px 44px -30px rgba(36, 21, 14, 0.45)',
        lift: '0 32px 80px -40px rgba(36, 21, 14, 0.55)',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
}
