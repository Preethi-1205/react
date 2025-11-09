/** @type {import('postcss-load-config').Config} */
module.exports = {
  plugins: [
    require('tailwindcss')('./tailwind.config.cjs'),
    require('autoprefixer'),
  ],
}