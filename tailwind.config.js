/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'hsl(249, 89%, 95%)',
          100: 'hsl(249, 89%, 90%)',
          200: 'hsl(249, 89%, 80%)',
          300: 'hsl(249, 89%, 70%)',
          400: 'hsl(249, 89%, 60%)',
          500: 'hsl(249, 89%, 50%)',
          600: 'hsl(249, 89%, 40%)',
          700: 'hsl(249, 89%, 30%)',
          800: 'hsl(249, 89%, 20%)',
          900: 'hsl(249, 89%, 10%)',
        },
        accent: {
          50: 'hsl(0, 100%, 95%)',
          100: 'hsl(0, 100%, 90%)',
          500: 'hsl(0, 100%, 50%)',
          600: 'hsl(0, 100%, 40%)',
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-in-out',
        slideUp: 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
