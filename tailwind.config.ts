import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFCA28',
          light: '#FFE082',
          dark: '#F9A825',
        },
        secondary: {
          DEFAULT: '#42A5F5',
          light: '#90CAF9',
          dark: '#1976D2',
        },
        accent: {
          DEFAULT: '#FF7043',
          light: '#FFAB91',
          dark: '#E64A19',
        },
        success: {
          DEFAULT: '#66BB6A',
          light: '#A5D6A7',
          dark: '#388E3C',
        },
        game: {
          bg: '#FFF8F0',
          card: '#FFFFFF',
          text: '#2D3748',
        },
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
      fontSize: {
        'game-sm': ['1.25rem', '1.75rem'],
        'game-base': ['1.5rem', '2rem'],
        'game-lg': ['2rem', '2.5rem'],
        'game-xl': ['2.5rem', '3rem'],
        'game-2xl': ['3rem', '3.5rem'],
        'game-3xl': ['4rem', '4.5rem'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.15)',
        'letter': '0 4px 12px rgba(0,0,0,0.12)',
        'letter-hover': '0 8px 20px rgba(0,0,0,0.2)',
      },
      animation: {
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97)',
        'shake': 'shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97)',
        'pulse-success': 'pulseSuccess 0.6s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
        'star-pop': 'starPop 0.5s ease-out forwards',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '60%': { transform: 'scale(1.1)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-10px)' },
          '40%': { transform: 'translateX(10px)' },
          '60%': { transform: 'translateX(-6px)' },
          '80%': { transform: 'translateX(6px)' },
        },
        pulseSuccess: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        starPop: {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '0' },
          '60%': { transform: 'scale(1.3) rotate(180deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(360deg)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
