/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'white': '#FFFFFF',
        'background': '#F4F5F6',
        'primary-dark': '#141416',
        'text-secondary': '#363940',
        'icon-fill': '#304659',
        'icon-stroke': '#1C2226',
        'black': '#000000',
        'text-tertiary': '#3B5266',
        'text-main': '#353945',
        'text-light': '#95A1BB',
        'brand-light': '#F5F9FC',
        'brand-bg': '#FAE9E0',
        'section-dark': '#2F2530',
        'card-dark': '#3D0400',
        'brand-orange': '#CE5111',
        'border-light': '#E6E8EC',
        'border-medium': '#E1E5EE',
        'text-gray': '#777E90',
        'search-bg': '#F7F7F7',
        'search-text': '#626264',
      },
      fontFamily: {
        rubik: ['Rubik', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        lato: ['Lato', 'sans-serif'],
        'dm-sans': ['"DM Sans"', 'sans-serif'],
        acme: ['Acme', 'sans-serif'],
        'open-sans': ['"Open Sans"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
