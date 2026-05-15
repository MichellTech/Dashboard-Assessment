/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/layouts/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    screens: {
      sm: '640px',
      // => @media (min-width: 640px) { ... }

      md: '768px',
      // => @media (min-width: 768px) { ... }

      lg: '1024px',
      // => @media (min-width: 1024px) { ... }

      xl: '1280px',
      // => @media (min-width: 1280px) { ... }

      '2xl': '1536px',
      // => @media (min-width: 1536px) { ... }
    },
    extend: {
      colors: {
    'primary': '#7A9705',
        'secondary': '#FBBF24',
        'accent': '#10B981',
        'support-text': '#333F3C',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Merriweather', 'serif'],
      },
      scale: {
        175: '1.75',
        200: '2',
      },
      lineHeight: {
        'extra-loose': '2.0',
        12: '5rem',
      },
      keyframes: {
        'gradient-flow': {
          '0%, 100%': { backgroundPosition: '0% 0%' },
          '50%': { backgroundPosition: '0% 100%' },
        },
        'orbit-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'gradient-flow': 'gradient-flow 3s ease-in-out infinite',
        'orbit-spin': 'orbit-spin 20s linear infinite',
      },
    },
  },
  plugins: [],
}
