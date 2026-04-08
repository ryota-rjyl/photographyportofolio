/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary:   '#0a0a0a',
        secondary: '#ffffff',
        surface:   '#f0f0f0',
        border:    '#e0e0e0',
        muted:     '#767676',
        subtle:    '#b0b0b0',
        accent:    '#0a0a0a',
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
}
