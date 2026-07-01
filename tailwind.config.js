import containerQueries from '@tailwindcss/container-queries'

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Renkler CSS değişkenlerinden gelir (src/index.css :root) → palet anında değişir
        base:      'rgb(var(--c-base) / <alpha-value>)',
        primary:   'rgb(var(--c-primary) / <alpha-value>)',
        secondary: 'rgb(var(--c-secondary) / <alpha-value>)',
        accent:    'rgb(var(--c-accent) / <alpha-value>)',
        surface:   'rgb(var(--c-surface) / <alpha-value>)',
        success:   'rgb(var(--c-success) / <alpha-value>)',
        warning:   'rgb(var(--c-warning) / <alpha-value>)',
        danger:    'rgb(var(--c-danger) / <alpha-value>)',
        disabled:  'rgb(var(--c-disabled) / <alpha-value>)',
        textmain:  'rgb(var(--c-textmain) / <alpha-value>)',
        textsub:   'rgb(var(--c-textsub) / <alpha-value>)',
      },
    },
  },
  plugins: [containerQueries],
}
