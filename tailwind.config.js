/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 15%, 8%)',
        text: 'hsl(0, 0%, 98%)',
        accent: 'hsl(190, 90%, 50%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(270, 85%, 60%)',
        success: 'hsl(142, 76%, 45%)',
        surface: 'hsl(240, 12%, 12%)',
        warning: 'hsl(38, 92%, 50%)',
        'text-muted': 'hsl(0, 0%, 65%)',
        'surface-hover': 'hsl(240, 12%, 16%)',
      },
      backgroundImage: {
        'gradient-vault': 'linear-gradient(135deg, hsl(270, 85%, 60%), hsl(190, 90%, 50%))',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'nft': '0 12px 48px hsla(190, 90%, 50%, 0.25)',
        'card': '0 8px 24px hsla(270, 85%, 10%, 0.3)',
        'glow': '0 0 40px hsla(270, 85%, 60%, 0.4)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-soft': 'bounce 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          'from': { boxShadow: '0 0 20px hsla(270, 85%, 60%, 0.4)' },
          'to': { boxShadow: '0 0 40px hsla(270, 85%, 60%, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}