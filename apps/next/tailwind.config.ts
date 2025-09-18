const { hairlineWidth } = require('nativewind/theme')
import theme from "../../packages/app/theme"

module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    '../../packages/app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './ui/**/*.{js,jsx,ts,tsx}',
    './packages/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
   ...theme
  },
  plugins: [
    require('tailwind-scrollbar')({
      nocompatible: true,
      preferredStrategy: 'pseudoelements',
    }),
    require('tailwindcss-animate')
  ],
  variants: {
    scrollbar: ['rounded'],
  },
  important: 'html',
  future: {
    hoverOnlyWhenSupported: true,
  },
}