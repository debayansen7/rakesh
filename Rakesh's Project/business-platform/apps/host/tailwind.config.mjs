import uiTokens from '@platform/ui-tokens';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [uiTokens],
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
};
