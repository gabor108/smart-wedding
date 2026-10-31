# igen. – Esküvői okosmeghívók

Magyar nyelvű React/Vite bemutatóoldal három kipróbálható meghívóval és demó adminfelülettel.

## Futtatás a saját gépeden

Node.js 24 és npm szükséges. A projekt mappájában:

```bash
npm ci
npm run dev
```

Nyisd meg a terminálban kiírt helyi címet (alapértelmezés: `http://localhost:5173`).
A főoldalról elérhető mindhárom meghívó és a saját felület. A demó adminnak nincs szüksége bejelentkezésre.

Meglévő klón frissítésekor előbb mentsd el a saját módosításaidat, majd:

```bash
git pull --ff-only origin main
npm ci
npm run dev
```

## GitHub Pages

A projektoldalhoz készülő build:

```bash
npm run build -- --base=/smart-wedding/
node scripts/prepare-pages.mjs
```

A `dist` mappa tartalma kerül a `gh-pages` ágra. A GitHub repó **Settings → Pages** oldalán a forrás legyen **Deploy from a branch**, az ág **gh-pages**, a könyvtár **/ (root)**. A GitHub a közzététel után itt jeleníti meg a működő webcímet.

A demóútvonalakhoz külön `index.html` készül, ezért a közvetlen megnyitás és az oldalfrissítés statikus tárhelyen is működik. A szokásos `npm run build` továbbra is a domain gyökerére épít.

## A demó határai

A vendégek, visszajelzések, meghívóadatok és egyedi tervezési vázlatok csak az adott böngésző `localStorage` tárában maradnak meg. Más eszközön a megosztott link az alap demót mutatja. Ez nem éles, több ügyfelet kezelő adminrendszer. A korábbi PHP backend nincs bekötve.

Ellenőrzés: `npm run build`, `npx eslint src/App.jsx src/main.jsx`. A teljes `npm run lint` a korábbi `app.js` és `src/pages/Admin.jsx` hibáit is jelzi.
