# Shoply – Online Webshop

## A projektről

A Shoply egy webáruház, ahol a felhasználók termékeket böngészhetnek, kereshetnek, szűrhetnek és rendezhetnek. A kiválasztott termékeket kosárba tehetik, ahol látják a termékek összesített árát.

A projekt iskolai IKT projektmunka keretében készült.

## Funkciók

- Termékek megjelenítése kártyákon
- Keresés név vagy márka alapján
- Szűrés kategória szerint
- Rendezés ár vagy név szerint
- Termék részletes oldala, méretválasztással
- Kosár: mennyiség módosítása, törlés, végösszeg
- Reszponzív megjelenés telefonon, tableten és számítógépen

## Felhasznált technológiák

- HTML – az oldalak szerkezete
- CSS és Bootstrap – megjelenés és reszponzív elrendezés
- JavaScript – a frontend működése
- Node.js – a backend szerver (http modul)
- JSON – a termékadatok tárolása
- Figma – drótváz és design tervek
- Trello – feladatok kezelése
- Git és GitHub – verziókezelés

## Hogyan működik?

### Frontend

- A JavaScript fetch-csel lekéri a termékeket a szervertől, és kártyákként megjeleníti őket.
- A kosár tartalmát a böngésző localStorage-ában tároljuk.

### Backend

- A `server.js` egy Node.js szerver, ami a `public` mappából kiszolgálja az oldalakat.
- A termékeket a `data/products.json` fájlból olvassa be.
- Csak GET kéréseket fogad.
- A keresést, szűrést és rendezést a szerver végzi, és JSON-ban küldi vissza az eredményt.

## Mappaszerkezet

```text
Shoply/
├── data/
│   └── products.json
├── public/
│   ├── index.html
│   ├── products.html
│   ├── product.html
│   ├── cart.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── script.js
│   │   ├── home.js
│   │   ├── products.js
│   │   ├── product.js
│   │   └── cart.js
│   └── img/
├── server.js
└── README.md
```

## Indítás

A projekt mappájában nyiss egy terminált, és írd be:

```bash
node server.js
```

Utána a böngészőben nyisd meg: http://127.0.0.1:3000

## API végpontok

- `GET /api/products` – összes termék
- `GET /api/products?category=Cipő` – szűrés kategóriára
- `GET /api/products?search=nike` – keresés
- `GET /api/products?sort=price-asc` – ár szerint növekvő (`price-desc`: csökkenő, `name-asc`: név szerint)
- `GET /api/products?limit=4` – csak az első 4 termék
- `GET /api/product?id=1` – egy termék
- `GET /api/categories` – a kategóriák listája

## Feladatmegosztás

A projektet két fő készítette.

Farkas Bence és Ádók Patrik:

1. – Frontend és design: Figma tervek, HTML oldalak, CSS és Bootstrap, reszponzív megjelenés.

2. – Backend és JavaScript: Node.js szerver, JSON adatok, API végpontok, keresés, szűrés, rendezés, kosár.

A tesztelést, a GitHubot és a prezentációt közösen csináltuk.

## Határidő

Bemutató: 2026. december 16–19.
