/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        white: "#fff",
        dbcherry:"#690b22",
        dbpeach:"#E07A5F",
        dbmoon:"#639FAB",
        dbcream:"#F1E3D3",
        dbforest:"#1B4D3E"
      
      },
      spacing: {},
      fontFamily: {
        "caption-1": "Open Sans",
      },
      borderRadius: {
        xl: "20px",
      },
    },
    fontSize: {
      ssm: "11.5px",
      sm: "14px",
      "5xl": "24px",
      xl: "20px",
      "21xl": "40px",
      inherit: "inherit",
    },
  },
  corePlugins: {
    preflight: true,
  },
  daisyui: {
    themes: [
      {

      },
    ],
  },
  plugins: [require("daisyui")],
};
