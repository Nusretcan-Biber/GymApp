/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary:   '#1A1A2E',
        secondary: '#16213E',
        accent:    '#E94560',
        surface:   '#F5F7FA',
        success:   '#27AE60',
        warning:   '#F39C12',
        danger:    '#E94560',
        disabled:  '#BDBDBD',
        textmain:  '#212121',
        textsub:   '#757575',
      },
    },
  },
  plugins: [],
}
