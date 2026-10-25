/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Secondary text; base-content at reduced opacity fails contrast on small labels.
        muted: "#5E6662",
        // Lilac from the style guide's poster tints; gives the search bar its hue.
        lilac: "#BDB4C2",
      },
      fontFamily: {
        sans: ['"Figtree Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        app: {
          "base-100": "#ECEEE9",
          "base-200": "#F7F8F5",
          "base-300": "#C9CEC6",
          "base-content": "#1D2321",
          neutral: "#1D2321",
          "neutral-content": "#F7F8F5",
          primary: "#2F6F6A",
          "primary-content": "#F7F8F5",
          secondary: "#3D5A80",
          "secondary-content": "#F7F8F5",
          accent: "#C98A3D",
          "accent-content": "#1D2321",
          info: "#3D5A80",
          success: "#2F6F6A",
          warning: "#C98A3D",
          error: "#A3412F",
          "--rounded-box": "0.375rem",
          "--rounded-btn": "0.375rem",
          "--rounded-badge": "0.25rem",
          "--animation-btn": "0",
          "--btn-focus-scale": "1",
          "--border-btn": "1.5px",
        },
      },
    ],
    logs: false,
  },
};
