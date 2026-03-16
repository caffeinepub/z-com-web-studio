/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bricolage Grotesque', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        background: 'oklch(7% 0.03 245)',
        foreground: 'oklch(95% 0.02 245)',
        card: {
          DEFAULT: 'oklch(11% 0.05 245)',
          foreground: 'oklch(95% 0.02 245)',
        },
        primary: {
          DEFAULT: 'oklch(55% 0.22 255)',
          foreground: 'oklch(98% 0.01 245)',
        },
        secondary: {
          DEFAULT: 'oklch(13% 0.06 245)',
          foreground: 'oklch(85% 0.03 245)',
        },
        muted: {
          DEFAULT: 'oklch(15% 0.05 245)',
          foreground: 'oklch(60% 0.04 245)',
        },
        accent: {
          DEFAULT: 'oklch(62% 0.20 255)',
          foreground: 'oklch(98% 0.01 245)',
        },
        border: 'oklch(20% 0.06 245)',
        input: 'oklch(20% 0.06 245)',
        ring: 'oklch(55% 0.22 255)',
        blue: {
          primary: 'oklch(55% 0.22 255)',
          accent: 'oklch(62% 0.20 255)',
          subtle: 'oklch(40% 0.12 255)',
          glow: 'oklch(60% 0.25 255)',
        },
        green: {
          wa: 'oklch(55% 0.18 145)',
          'wa-hover': 'oklch(50% 0.18 145)',
        },
      },
      boxShadow: {
        'glow-blue': '0 0 30px oklch(60% 0.25 255 / 0.4), 0 0 60px oklch(60% 0.25 255 / 0.2)',
        'glow-blue-sm': '0 0 15px oklch(60% 0.25 255 / 0.3)',
        'glow-green': '0 0 20px oklch(55% 0.18 145 / 0.4)',
        'card': '0 4px 24px oklch(0% 0 0 / 0.4)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
