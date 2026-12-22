/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        zigma: {
          ocean: "#0A5C70",
          teal: "#0E7490",
          lagoon: "#0D9488",
          leaf: "#15803D",
          emerald: "#10B981",
          mist: "#F3FAF8",
        },
      },
      boxShadow: {
        card: "0 1px 2px 0 rgb(10 92 112 / 0.05), 0 4px 12px -2px rgb(13 148 136 / 0.06)",
        modal: "0 20px 30px -8px rgb(6 78 99 / 0.18), 0 8px 12px -6px rgb(16 185 129 / 0.10)",
      },
    },
  },
  plugins: [],
};
