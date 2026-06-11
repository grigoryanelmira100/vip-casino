/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        bebas: ['"Bebas Neue"', "sans-serif"],
      },
      colors: {
        lightblue: "#CED8E8",
        gold: {
          100: "#F5EDCB",
          200: "#43320F",
          300: "#EEC15924",
          400: "#FFE09A",
          500: "#524635",
        },
        gray: {
          100: "#F5F3F0",
          300: "#C5CBD7",
          900: "#9CA3AF",
        },
      },
      borderColor: {
        "white-gold": "#F5E9A8",
      },
      backgroundImage: {
        "hero-mobile": "url('/images/background/hero-400.webp')",
        hero: "url('/images/background/hero.webp')",
        "hero-card": "url('/images/background/hero-card.webp')",
        game: "url('/images/background/games.webp')",
        sport: "url('/images/background/sport.webp')",
        promotion: "url('/images/background/promotion.webp')",
        card: "url('/images/background/card-bg.webp')",
        payment: "url('/images/background/payment.webp')",
        casino: "url('/images/background/casino.webp')",
        "card-img": "url('/images/background/card.webp')",
        "gradient-white-gold":
          "linear-gradient(90deg, #FDFCE8 0%, #E4C082 100%)",
        "gradient-grey":
          "linear-gradient(90deg, rgba(21, 24, 30, 0.7) 0%, rgba(21, 24, 30, 0) 100%)",
        gold: "linear-gradient(90deg,#6C4829 0%, #9F7048 17%,#FFE09A 48%, #9F7048 78%,#6C4829 100%)",
        "light-gold":
          "linear-gradient(90deg,rgba(108, 72, 41, 0.32) 0%,rgba(159, 112, 72, 0.32) 17%,rgba(255, 224, 154, 0.32) 48%,rgba(159, 112, 72, 0.32) 78%,rgba(108, 72, 41, 0.32) 100%)",
        grey: "linear-gradient(90deg, #070709 0%, #24252A 100%)",
      },
      boxShadow: {
        gold: "0px 0px 24px 0px #A77939",
      },
    },
  },
  plugins: [],
};
