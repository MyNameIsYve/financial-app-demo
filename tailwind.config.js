/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#0038ff',
        'primary-bg': '#ffffff',
        'secondary-bg': '#f6f8fa',
        'text-primary': '#050807',
        'text-secondary': '#446480',
        'text-tertiary': '#a5b1b8',
        'status-negative': '#ff0067',
        'status-positive': '#00c853',
        'status-info': 'rgba(0, 56, 255, 0.1)',
        'border-light': '#ebebeb',
        'border-medium': '#eaeceb',
        'border-dark': '#d9d9d9',
        'border-line': '#edeeee',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'xs': '10px',
        'sm': '12px',
        'base': '14px',
        'lg': '17px',
        '2xl': '24px',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '24px',
        '6': '32px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'full': '100px',
      },
    },
  },
  plugins: [],
}
