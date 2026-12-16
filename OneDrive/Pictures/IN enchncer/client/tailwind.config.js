/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        figma: {
          blue: '#18A0FB',
          purple: '#7B61FF',
          pink: '#FF00FF',
          orange: '#F24E1E',
          green: '#0ACF83',
          dark: '#1E1E1E',
          gray: '#F3F3F3',
          border: '#E5E5E5'
        }
      }
    },
  },
  plugins: [],
}
