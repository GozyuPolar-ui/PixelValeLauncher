/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#fbf9f5",
        "surface-container-low": "#f5f3ef",
        "surface-container": "#efeeea",
        "surface-container-high": "#eae8e4",
        "surface-container-highest": "#e4e2de",
        primary: "#994032",
        "primary-container": "#b85848",
        secondary: "#466556",
        "secondary-fixed": "#c8ead8",
        "on-surface": "#1b1c1a",
        "on-surface-variant": "#55423f",
        "ink-rich": "#2D2926",
        "ink-muted": "#6B655E",
        outline: "#89726e",
        "outline-variant": "#dcc0bc",
        "paper-dark": "#F2EBE1",
        error: "#ba1a1a",
      },
      fontFamily: {
        display: ["Space Mono", "monospace"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};