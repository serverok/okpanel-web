/** @type {import('tailwindcss').Config} */
module.exports = {
  // Every file that can contain Tailwind class names, including inline <script>s
  // in the templates that toggle classes such as `hidden`.
  content: ["./src/**/*.{njk,html,md,js,json}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
