/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: '#FAF8F5',
        ink: '#141416',
        purple: '#7C3AED',
        lime: '#C8FF2E',
        orange: '#FF5A1F',
        cobalt: '#1D4ED8',
      },
      boxShadow: {
        nb: '4px 4px 0 #141416',
        'nb-sm': '2px 2px 0 #141416',
        'nb-lg': '6px 6px 0 #141416',
      },
      borderWidth: {
        2: '2px',
      },
    },
  },
  plugins: [],
};
