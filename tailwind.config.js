/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#090a0f',
        foreground: '#f8fafc',
        surface: {
          DEFAULT: '#111319',
          elevated: '#171a23',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(255, 255, 255, 0.18)',
        },
        muted: {
          DEFAULT: '#94a3b8',
          dark: '#64748b',
        },
        accent: {
          DEFAULT: '#f59e0b', // warm incandescent amber
          glow: 'rgba(245, 158, 11, 0.15)',
          subtle: '#d97706',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Syne"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: {
        'tightest': '-0.06em',
        'tighter': '-0.04em',
        'tight': '-0.02em',
        'widest-editorial': '0.25em',
      },
    },
  },
  plugins: [],
}
