/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: {
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        heading: ["Montserrat", "sans-serif"],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite', // slower bounce
      },
      keyframes: {
        wiggleX: {
          "0%, 100%": { transform: "translateX(8px)" },
          "50%": { transform: "translateX(16px)" }, // moves slightly right
        },
      },
      animation: {
        wiggleX: "wiggleX 1.5s ease-in-out infinite",
      },
    },
    keyframes: {
      updown: {
        "0%, 100%": { transform: "translateY(0)" },
        "50%": { transform: "translateY(-8px)" },
      },
    },
    animation: {
      updown: "updown 1.5s ease-in-out infinite",
    },
    keyframes: {
      bell: {
        "0%, 100%": { transform: "rotate(0deg)" },
        "25%": { transform: "rotate(-15deg)" },
        "75%": { transform: "rotate(15deg)" },
      },
    },
    animation: {
      bell: "bell 0.4s ease-in-out infinite",
    },
  },
  plugins: [],
}

