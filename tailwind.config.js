/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "bg-base":        "#0e0e0e",
        "bg-surface":     "#131313",
        "bg-surface-low": "#1c1b1b",
        "bg-card":        "#201f1f",
        "bg-card-high":   "#2a2a2a",
        "neon-primary":   "#ffb4ab",
        "neon-secondary": "#e3b5ff",
        "neon-tertiary":  "#ffb95d",
        "neon-crimson":   "#ff544b",
        "on-bg":          "#e5e2e1",
        "on-surface-muted": "#e7bcb8",
        "outline":        "#ae8883",
        "outline-dim":    "#5e3f3c",
      },
      fontFamily: {
        display:  ['"Playfair Display"', 'serif'],
        mono:     ['"Space Mono"', 'monospace'],
        body:     ['Geist', 'sans-serif'],
      },
      keyframes: {
        glitch: {
          '0%,100%': { textShadow: '2px 0 0 rgba(255,180,171,0.5), -2px 0 0 rgba(227,181,255,0.5)' },
          '25%,75%': { textShadow: '-2px 0 0 rgba(255,180,171,0.5), 2px 0 0 rgba(227,181,255,0.5)' },
          '50%':     { textShadow: '3px 0 0 rgba(255,84,75,0.6), -3px 0 0 rgba(227,181,255,0.6)' },
        },
        flicker: {
          '0%,100%': { opacity: '1' },
          '92%':     { opacity: '1' },
          '93%':     { opacity: '0.3' },
          '94%':     { opacity: '1' },
          '96%':     { opacity: '0.5' },
          '97%':     { opacity: '1' },
        },
        'fog-drift': {
          '0%':   { transform: 'translateX(-5%) scaleX(1.1)' },
          '50%':  { transform: 'translateX(5%) scaleX(1)' },
          '100%': { transform: 'translateX(-5%) scaleX(1.1)' },
        },
        'neon-pulse': {
          '0%,100%': { boxShadow: '0 0 5px rgba(255,180,171,0.3), inset 0 0 5px rgba(255,180,171,0.1)', borderColor: 'rgba(255,180,171,0.4)' },
          '50%':     { boxShadow: '0 0 25px rgba(255,180,171,0.7), inset 0 0 12px rgba(255,180,171,0.3)', borderColor: 'rgba(255,180,171,0.9)' },
        },
        'reveal-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%':   { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        blink: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0' },
        },
        'particle-float': {
          '0%':   { transform: 'translateY(0px) translateX(0px)', opacity: '0' },
          '20%':  { opacity: '0.6' },
          '80%':  { opacity: '0.4' },
          '100%': { transform: 'translateY(-120px) translateX(30px)', opacity: '0' },
        },
        'gradient-shift': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%':     { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        glitch:          'glitch 1.5s ease-in-out infinite',
        flicker:         'flicker 4s linear infinite',
        'fog-drift':     'fog-drift 18s ease-in-out infinite',
        'fog-drift-rev': 'fog-drift 22s ease-in-out infinite reverse',
        'neon-pulse':    'neon-pulse 2.5s ease-in-out infinite',
        'reveal-up':     'reveal-up 0.7s ease forwards',
        'slow-zoom':     'slow-zoom 20s ease-in-out infinite alternate',
        blink:           'blink 1s step-end infinite',
        'particle-float':'particle-float 6s ease-in-out infinite',
        'gradient-shift':'gradient-shift 6s ease infinite',
      },
    },
  },
  plugins: [],
}
