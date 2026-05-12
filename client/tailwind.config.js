/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05070b',
        panel: '#0b1220',
        neon: {
          cyan: '#3df2ff',
          green: '#67f38b',
          purple: '#b277ff'
        }
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(61, 242, 255, 0.35), 0 0 48px rgba(61, 242, 255, 0.08)'
      },
      backgroundImage: {
        grid:
          'linear-gradient(rgba(61,242,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(61,242,255,0.06) 1px, transparent 1px)'
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'monospace']
      }
    }
  },
  plugins: []
};
