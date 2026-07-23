/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#07060b',
        charcoal: '#0f0e16',
        smoked: '#14131e',
        graphite: '#1c1b28',
        ash: '#252333',
        ashLight: '#302e44',
        blood: {
          DEFAULT: '#7a1f1f',
          deep: '#5c1515',
          glow: '#c43030',
        },
        bronze: {
          DEFAULT: '#8a6a3b',
          light: '#a8854f',
          glow: '#c9a364',
        },
        stone: {
          DEFAULT: '#6b6b7a',
          light: '#8a8a9a',
          dark: '#4a4a58',
        },
        steel: {
          DEFAULT: '#5a5f6b',
          light: '#7a7f8c',
        },
        bone: '#eeeae0',
        ivory: '#d8d4cc',
        muted: '#9a9690',
      },
      fontFamily: {
        display: ['"Archivo"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '0.25em',
        wide2: '0.15em',
      },
      backdropBlur: {
        glass: '20px',
        deep: '32px',
        heavy: '48px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      borderRadius: {
        glass: '20px',
        'glass-lg': '28px',
        'glass-xl': '36px',
        'glass-sm': '14px',
        pill: '9999px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0,0,0,0.55), inset 0 1px 0 0 rgba(255,255,255,0.07), inset 0 0 0 1px rgba(255,255,255,0.04)',
        'glass-lg': '0 24px 60px -8px rgba(0,0,0,0.65), inset 0 1px 0 0 rgba(255,255,255,0.09), inset 0 0 0 1px rgba(255,255,255,0.05)',
        'glass-sm': '0 4px 20px 0 rgba(0,0,0,0.4), inset 0 1px 0 0 rgba(255,255,255,0.06)',
        'glass-inset': 'inset 0 2px 8px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.04)',
        glow: '0 0 40px -8px rgba(138,106,59,0.3)',
        'blood-glow': '0 0 40px -8px rgba(168,50,50,0.4)',
        'blue-glow': '0 0 60px -10px rgba(80,120,255,0.25)',
        float: '0 24px 60px -10px rgba(0,0,0,0.75)',
        'float-lg': '0 40px 80px -16px rgba(0,0,0,0.8)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'drift': 'drift 22s ease-in-out infinite',
        'drift2': 'drift2 26s ease-in-out infinite',
        'drift3': 'drift3 18s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 5s ease-in-out infinite',
        'pulse-slow2': 'pulseSlow2 7s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -20px) scale(1.08)' },
          '66%': { transform: 'translate(-20px, 15px) scale(0.94)' },
        },
        drift2: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '40%': { transform: 'translate(-40px, 20px) scale(1.1)' },
          '70%': { transform: 'translate(25px, -15px) scale(0.92)' },
        },
        drift3: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(15px, 25px) scale(1.06)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.65' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' },
        },
        pulseSlow2: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
};
