import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#fbf7f2',
        'bg-2': '#f4ece1',
        ink: '#18100c',
        muted: '#6b5d53',
        muted2: '#9a8780',
        copper: '#c27845',
        'copper-dark': '#a45f32',
        'copper-soft': '#f3e6d8',
        espresso: '#1b1410',
        cream: '#fffaf5',
        line: 'rgba(24,16,12,.09)',
        'line-strong': 'rgba(24,16,12,.16)',
      },
      fontFamily: {
        sans: ['var(--font-instrument)'],
        display: ['var(--font-fraunces)'],
      },
      boxShadow: {
        soft: '0 10px 40px rgba(39,23,12,.07), 0 2px 8px rgba(39,23,12,.04)',
        lift: '0 30px 80px rgba(32,18,8,.10), 0 8px 24px rgba(32,18,8,.06)',
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '28px',
      },
      maxWidth: {
        site: '1160px',
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'fade-up': 'fadeUp .7s cubic-bezier(.2,.7,.2,1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(22px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
