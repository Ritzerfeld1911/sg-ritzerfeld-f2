# SG Merkstein Ritzerfeld – F2 Team-App

Web-App für die F2-Junioren, live unter https://ritzerfeld1911.github.io/sg-ritzerfeld-f2/

- `index.html`: die ganze App (Daten kommen aus Google Apps Script).
- `app.css`: fest gebautes Tailwind-CSS. Wenn in `index.html` neue Tailwind-Klassen dazukommen, neu bauen:
  `npx tailwindcss@3 -i tailwind.input.css -o app.css --minify`
  und danach in `index.html` die Zahl bei `app.css?v=` hochzählen.
- `OneSignalSDKWorker.js`: Push-Mitteilungen.
