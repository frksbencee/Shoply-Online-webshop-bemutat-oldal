
# 🛍️ Shoply – Online Webshop

## 📌 A projektről

A **Shoply** egy modern, reszponzív webáruház, amelyben a felhasználók különböző termékeket böngészhetnek, kereshetnek, szűrhetnek és rendezhetnek. A kiválasztott termékeket egy virtuális kosárba helyezhetik, ahol megtekinthetik a termékek összesített árát.

A projekt egy iskolai IKT projektmunka keretében készül. Célunk egy esztétikus, könnyen használható és minden eszközön megfelelően működő weboldal létrehozása.

## 🎯 A projekt célja

Egy olyan webáruház elkészítése, amely bemutatja a frontend és backend fejlesztés alapjait, különös tekintettel a JavaScript és a Node.js használatára.

## ✨ Tervezett funkciók

- Termékek megjelenítése kártyákon.
- Termékek keresése név alapján.
- Termékek szűrése kategóriák szerint.
- Termékek rendezése ár alapján.
- Termékek részletes adatainak megtekintése.
- Termékek kosárba helyezése.
- Kosár tartalmának megtekintése.
- Termékek mennyiségének módosítása és eltávolítása.
- Kosár végösszegének automatikus kiszámítása.
- Reszponzív megjelenés mobiltelefonon, tableten és számítógépen.

## 🛠️ Felhasznált technológiák

| Technológia | Felhasználás |
|---|---|
| HTML | Az oldalak szerkezete |
| CSS | Egyedi megjelenés |
| Bootstrap | Reszponzív elrendezés és komponensek |
| JavaScript | Frontend működés és interaktivitás |
| Node.js | Backend szerver |
| Express.js | API végpontok kezelése |
| JSON | Termékadatok tárolása |
| Figma | Drótvázak és design tervek |
| Trello | Feladatok kezelése |
| Git és GitHub | Verziókezelés és közös munka |

## ⚙️ A projekt működése

A weboldal frontend és backend részből áll.

### Frontend

- Megjeleníti a termékeket.
- Kezeli a keresést, szűrést és rendezést.
- JavaScript segítségével kommunikál a szerverrel.
- Kezeli a kosár tartalmát és kiszámítja a végösszeget.

### Backend

- Node.js és Express.js segítségével működik.
- JSON fájlból szolgáltatja a termékadatokat.
- GET kéréseket fogad.
- Elvégzi a termékek keresését, szűrését és rendezését.
- JSON formátumban küldi vissza az adatokat a frontendnek.

## 📁 Projektstruktúra

```text
Shoply/
│
├── public/
│   ├── index.html
│   ├── products.html
│   ├── product.html
│   ├── cart.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── script.js
│   │   ├── products.js
│   │   └── cart.js
│   │
│   └── images/
│
├── data/
│   └── products.json
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Telepítés és indítás

### 1. Repository letöltése

```bash
git clone [REPOSITORY_URL]
```

### 2. Projektmappa megnyitása

```bash
cd Shoply
```

### 3. Szükséges csomagok telepítése

```bash
npm install
```

### 4. A szerver elindítása

```bash
node server.js
```

Ezután a weboldal a szerver által megadott címen lesz elérhető a böngészőben.

## 🔌 API végpontok

A backend GET kérésekkel szolgáltatja az adatokat.

| Végpont | Leírás |
|---|---|
| `GET /api/products` | Összes termék lekérése |
| `GET /api/products?category=...` | Termékek szűrése kategória szerint |
| `GET /api/products?sort=price-asc` | Rendezés növekvő ár szerint |
| `GET /api/products?sort=price-desc` | Rendezés csökkenő ár szerint |
| `GET /api/products?search=...` | Termékek keresése név alapján |

## 👥 Csapatmunka és feladatmegosztás

A projektet két fő készíti.

### 1. csapattag – Frontend és design

- Figma drótvázak és design tervek készítése.
- HTML oldalak kialakítása.
- CSS és Bootstrap használata.
- Reszponzív megjelenés elkészítése.
- Termékek vizuális megjelenítése.

### 2. csapattag – Backend és JavaScript

- Node.js és Express szerver elkészítése.
- JSON termékadatok kezelése.
- GET API végpontok létrehozása.
- Keresés, szűrés és rendezés megvalósítása.
- Kosár működésének programozása.

A tesztelést, a GitHub kezelését és a prezentáció elkészítését közösen végezzük.

## 📱 Reszponzivitás

A Shoply célja, hogy minden eszközön megfelelően működjön:

- Mobiltelefonok
- Tabletek
- Laptopok
- Asztali számítógépek

A reszponzív kialakítást Bootstrap és egyedi CSS segítségével valósítjuk meg.

## 📅 Projekt határideje

**Bemutató: 2026. december 16. - december 19.**

## 📚 Projektmunka

Ez a projekt iskolai IKT projektmunka keretében készül, oktatási céllal.
