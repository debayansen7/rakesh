/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('@platform/ui-tokens/tailwind.preset.cjs')],
  prefix: 'ct-',
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    '../../packages/form-kit/src/**/*.{ts,tsx}',
  ],
};
