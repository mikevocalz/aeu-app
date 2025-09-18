/**
 * Local Tailwind config for React Native Reusables CLI.
 * Your app(s) can keep using their own Tailwind configs.
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.{ts,tsx}",
    "!./node_modules/**",
    "!./dist/**",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
