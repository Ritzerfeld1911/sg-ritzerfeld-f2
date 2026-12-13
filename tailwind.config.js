// Baut app.css aus den in index.html benutzten Tailwind-Klassen.
// Nach neuen Klassen in index.html neu bauen:
//   npx tailwindcss@3 -i tailwind.input.css -o app.css --minify
module.exports = {
  content: ['./index.html'],
  safelist: [{ pattern: /^grid-cols-([1-9])$/ }],
  theme: { extend: {} },
  plugins: [],
};
