/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"] },
      boxShadow: {
        neon: "0 0 0 1px rgba(34,197,94,.35), 0 0 32px rgba(34,197,94,.22), 0 0 120px rgba(34,197,94,.08)"
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: ".88" },
          "80%": { opacity: ".95" }
        }
      },
      animation: { flicker: "flicker 3.5s infinite" }
    },
  },
  plugins: [],
}
