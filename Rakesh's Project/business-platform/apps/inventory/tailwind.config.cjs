/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('@platform/ui-tokens/tailwind.preset.cjs')],
  prefix: 'inv-',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
};
