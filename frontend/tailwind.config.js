/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        saffron: { 400:'#fb923c', 500:'#f97316', 600:'#ea580c' },
        bharat:  { blue:'#1e3a8a', navy:'#0f2764', green:'#15803d' },
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'float-slow':  'float 9s ease-in-out infinite',
        'blob':        'blob 8s infinite',
        'shimmer':     'shimmer 2.5s linear infinite',
        'spin-slow':   'spin 20s linear infinite',
        'ping-slow':   'ping 3s cubic-bezier(0,0,0.2,1) infinite',
      },
      keyframes: {
        float:   { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-14px)' } },
        blob:    { '0%,100%':{ transform:'scale(1) translate(0,0)' }, '33%':{ transform:'scale(1.1) translate(20px,-30px)' }, '66%':{ transform:'scale(0.9) translate(-15px,15px)' } },
        shimmer: { '0%':{ backgroundPosition:'-200% 0' }, '100%':{ backgroundPosition:'200% 0' } },
      },
      boxShadow: {
        'glow-orange': '0 0 30px rgba(249,115,22,0.25)',
        'glow-blue':   '0 0 40px rgba(30,58,138,0.15)',
        'card':        '0 4px 24px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
        'card-hover':  '0 16px 48px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
}
