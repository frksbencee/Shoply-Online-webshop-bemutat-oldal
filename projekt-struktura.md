# Shoply – Online Webshop

## 1. A projekt bemutatása

A Shoply egy online ruházati webshop, amely különböző márkák termékeit mutatja be.

A projekt HTML, CSS, JavaScript és Node.js technológiákkal készült.

## 2. Projektstruktúra

- `server.js` – A webszerver működéséért felelős.
- `package.json` – A projekt beállításait tartalmazza.
- `package-lock.json` – A függőségek verzióit rögzíti.

### `data` mappa

- `products.json` – A webshop termékeinek adatait tárolja, például nevüket, márkájukat, árukat, képeiket és méreteiket.

### `public` mappa

A böngésző számára elérhető fájlokat tartalmazza.

#### HTML fájlok

- `index.html` – A webshop kezdőlapja.
- `products.html` – A terméklista oldala.
- `product.html` – Egy kiválasztott termék részletes oldala.
- `cart.html` – A bevásárlókosár oldala.

### `css` mappa

- `style.css` – A weboldal megjelenéséért felel. Itt találhatók a színek, betűtípusok, elrendezések, animációk és reszponzív beállítások.

### `js` mappa

A JavaScript-fájlok a webshop működését biztosítják.

- `script.js` – Általános JavaScript-funkciók.
- `home.js` – A kezdőlap működéséhez kapcsolódó funkciók.
- `products.js` – Termékek betöltése, megjelenítése, keresése, szűrése és rendezése.
- `product.js` – A termék részletes adatainak megjelenítése.
- `cart.js` – A bevásárlókosár kezelése.

## 3. A szerver működése

A projekt Node.js alapú HTTP-szervert használ.

### API-végpontok

| API-végpont | Feladat |
|---|---|
| `/api/products` | Összes termék lekérése |
| `/api/product?id=1` | Egy termék lekérése azonosító alapján |
| `/api/categories` | Termékkategóriák lekérése |

### Az API funkciói

- Termékek keresése név vagy márka alapján.
- Termékek kategória szerinti szűrése.
- Rendezés ár szerint növekvő sorrendben.
- Rendezés ár szerint csökkenő sorrendben.
- Rendezés név szerint.
- Termékek számának korlátozása.

## 4. A projekt elindítása

A projekt főkönyvtárában terminált kell nyitni.

A szerver elindítása:

```bash
node server.js