export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#08090d',
          900: '#0d0f16',
          850: '#111420',
          800: '#161a29',
          700: '#1f2436',
          600: '#2b3149',
        },
        amber: {
          400: '#f4b860',
          500: '#eea23f',
        },
        violet: {
          400: '#9d8cff',
          500: '#7c65ff',
        },
        mint: {
          400: '#5fe3c0',
          500: '#37c9a4',
        },
        coral: {
          400: '#ff7a7a',
          500: '#f0555f',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px -20px rgba(0,0,0,0.7)',
        'glow-amber': '0 0 40px -8px rgba(244,184,96,0.45)',
        'glow-violet': '0 0 40px -8px rgba(124,101,255,0.45)',
      },
      backgroundImage: {
        'mesh-dark':
          'radial-gradient(at 20% 10%, rgba(124,101,255,0.25) 0px, transparent 50%), radial-gradient(at 85% 15%, rgba(244,184,96,0.18) 0px, transparent 50%), radial-gradient(at 50% 90%, rgba(55,201,164,0.18) 0px, transparent 50%)',
        'mesh-light':
          'radial-gradient(at 20% 10%, rgba(124,101,255,0.16) 0px, transparent 50%), radial-gradient(at 85% 15%, rgba(244,184,96,0.14) 0px, transparent 50%), radial-gradient(at 50% 90%, rgba(55,201,164,0.14) 0px, transparent 50%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: 0.5 },
          '50%': { opacity: 0.9 },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
