
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF4EC',
        brown: '#4A3427',
        moss: '#6B8E62',
        rose: '#E4A6A6'
      },
      borderRadius: { xl2: '1rem' }
    }
  },
  plugins: [],
}
