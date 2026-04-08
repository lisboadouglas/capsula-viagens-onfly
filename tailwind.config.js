/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        onfly: {
          50: '#FAFBFC',
          100: '#F2F5F7',
          200: '#E1E8ED',
          300: '#009EFB',
          400: '#0C93F5',
          500: '#2872FA',
          600: '#1476BC',
          700: '#1F6391',
          800: '#3A4F66',
          900: '#192A3D',
        },
      },
      borderRadius: {
        pill: '56px',
      },
    },
  },
  plugins: [],
}
