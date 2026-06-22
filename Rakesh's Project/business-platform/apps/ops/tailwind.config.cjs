/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('@platform/ui-tokens/tailwind.preset.cjs')],
  prefix: 'ops-',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
};
