/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0f172a',
        surface: '#131b2e',
        surface2: '#182238',
        line: '#233047',
        cyan: {
          DEFAULT: '#0ea5e9',
        },
        teal: {
          DEFAULT: '#2dd4bf',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(circle at 15% 0%, rgba(14,165,233,0.16), transparent 45%), radial-gradient(circle at 85% 15%, rgba(45,212,191,0.12), transparent 40%)',
      },
    },
  },
  plugins: [],
}
