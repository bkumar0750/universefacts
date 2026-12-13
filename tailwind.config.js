/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void:    '#03060d',
        deep:    '#050914',
        surface: '#09101f',
        raised:  '#0f172a',
      },
      fontFamily: {
        sans:    ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      backgroundOpacity: { 3: '0.03', 4: '0.04', 6: '0.06', 8: '0.08' },
      animation: {
        'orbit-slow': 'orbit-rotate 120s linear infinite',
        'orbit-fast': 'orbit-rotate 20s linear infinite',
        'fade-in-up': 'fade-in-up 0.35s cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [],
}
