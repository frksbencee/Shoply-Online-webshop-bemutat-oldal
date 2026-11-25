const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { url } = require("node:inspector");

let products =[
  {
    "id": 1,
    "name": "Premium Straight Jeans",
    "brand": "Levi's",
    "category": "Nadrág",
    "price": 32990,
    "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700",
    "description": "Prémium minőségű, egyenes szabású farmernadrág.",
    "sizes": ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    "id": 2,
    "name": "Wide Leg Trousers",
    "brand": "Zara",
    "category": "Nadrág",
    "price": 18990,
    "image": "https://images.unsplash.com/photo-1506629905607-d9b1f5e6e1d2?w=700",
    "description": "Elegáns, bő szárú nadrág modern megjelenéssel.",
    "sizes": ["XS", "S", "M", "L", "XL"]
  },
  {
    "id": 3,
    "name": "Tailored Wool Pants",
    "brand": "COS",
    "category": "Nadrág",
    "price": 54990,
    "image": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700",
    "description": "Prémium gyapjúhatású elegáns nadrág.",
    "sizes": ["XS", "S", "M", "L", "XL"]
  },
  {
    "id": 4,
    "name": "Luxury Track Pants",
    "brand": "Adidas",
    "category": "Nadrág",
    "price": 27990,
    "image": "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=700",
    "description": "Sportos, kényelmes nadrág ikonikus stílusban.",
    "sizes": ["S", "M", "L", "XL", "XXL"]
  },
  {
    "id": 5,
    "name": "Monogram Denim",
    "brand": "Gucci",
    "category": "Nadrág",
    "price": 289990,
    "image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700",
    "description": "Designer stílusú prémium farmernadrág.",
    "sizes": ["XS", "S", "M", "L", "XL"]
  },
  {
    "id": 6,
    "name": "Classic Chinos",
    "brand": "Ralph Lauren",
    "category": "Nadrág",
    "price": 44990,
    "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=700",
    "description": "Időtálló chino nadrág elegáns részletekkel.",
    "sizes": ["S", "M", "L", "XL", "XXL"]
  },
  {
    "id": 7,
    "name": "Cargo Utility Pants",
    "brand": "Carhartt WIP",
    "category": "Nadrág",
    "price": 49990,
    "image": "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=700",
    "description": "Modern cargo nadrág praktikus zsebekkel.",
    "sizes": ["XS", "S", "M", "L", "XL"]
  },
  {
    "id": 8,
    "name": "Designer Leather Pants",
    "brand": "Prada",
    "category": "Nadrág",
    "price": 459990,
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700",
    "description": "Különleges designer ihletésű bőrnadrág.",
    "sizes": ["XS", "S", "M", "L"]
  },
  {
    "id": 9,
    "name": "Air Force 1",
    "brand": "Nike",
    "category": "Cipő",
    "price": 44990,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    "description": "Klasszikus sportcipő időtálló dizájnnal.",
    "sizes": ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"]
  },
  {
    "id": 10,
    "name": "Samba OG",
    "brand": "Adidas",
    "category": "Cipő",
    "price": 42990,
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700",
    "description": "Ikonikus utcai sneaker klasszikus megjelenéssel.",
    "sizes": ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"]
  },
  {
    "id": 11,
    "name": "Triple S Sneakers",
    "brand": "Balenciaga",
    "category": "Cipő",
    "price": 329990,
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700",
    "description": "Különleges megjelenésű prémium designer sneaker.",
    "sizes": ["39", "40", "41", "42", "43", "44", "45"]
  },
  {
    "id": 12,
    "name": "Classic Leather Sneakers",
    "brand": "Prada",
    "category": "Cipő",
    "price": 249990,
    "image": "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700",
    "description": "Minimalista luxus bőr sneaker.",
    "sizes": ["36", "37", "38", "39", "40", "41", "42", "43", "44"]
  },
  {
    "id": 13,
    "name": "574 Classic",
    "brand": "New Balance",
    "category": "Cipő",
    "price": 42990,
    "image": "https://images.unsplash.com/photo-1539185441755-769473a23570?w=700",
    "description": "Kényelmes lifestyle sportcipő.",
    "sizes": ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"]
  },
  {
    "id": 14,
    "name": "Leather Loafers",
    "brand": "Gucci",
    "category": "Cipő",
    "price": 349990,
    "image": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700",
    "description": "Elegáns bőr mokaszin klasszikus stílusban.",
    "sizes": ["39", "40", "41", "42", "43", "44", "45"]
  },
  {
    "id": 15,
    "name": "Speedcat Sneakers",
    "brand": "Puma",
    "category": "Cipő",
    "price": 36990,
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700",
    "description": "Sportos, alacsony profilú utcai cipő.",
    "sizes": ["36", "37", "38", "39", "40", "41", "42", "43", "44"]
  },
  {
    "id": 16,
    "name": "Luxury Chelsea Boots",
    "brand": "Saint Laurent",
    "category": "Cipő",
    "price": 389990,
    "image": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=700",
    "description": "Elegáns designer bokacsizma prémium kivitelben.",
    "sizes": ["39", "40", "41", "42", "43", "44"]
  },
  {
    "id": 17,
    "name": "Classic Wool Coat",
    "brand": "Max Mara",
    "category": "Kabát",
    "price": 429990,
    "image": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700",
    "description": "Időtálló, elegáns gyapjúkabát.",
    "sizes": ["XS", "S", "M", "L", "XL"]
  },
  {
    "id": 18,
    "name": "Puffer Jacket",
    "brand": "The North Face",
    "category": "Kabát",
    "price": 119990,
    "image": "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=700",
    "description": "Meleg, kényelmes téli puffer kabát.",
    "sizes": ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    "id": 19,
    "name": "Leather Biker Jacket",
    "brand": "AllSaints",
    "category": "Kabát",
    "price": 159990,
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700",
    "description": "Modern motoros stílusú bőrdzseki.",
    "sizes": ["XS", "S", "M", "L", "XL"]
  },
  {
    "id": 20,
    "name": "Oversized Trench Coat",
    "brand": "Burberry",
    "category": "Kabát",
    "price": 649990,
    "image": "https://images.unsplash.com/photo-1548624149-f7d3f9c2e7d3?w=700",
    "description": "Elegáns, oversized trench coat klasszikus részletekkel.",
    "sizes": ["XS", "S", "M", "L", "XL"]
  },
  {
    "id": 21,
    "name": "Denim Jacket",
    "brand": "Levi's",
    "category": "Kabát",
    "price": 59990,
    "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=700",
    "description": "Klasszikus farmerdzseki mindennapi viseletre.",
    "sizes": ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    "id": 22,
    "name": "Technical Shell Jacket",
    "brand": "Arc'teryx",
    "category": "Kabát",
    "price": 249990,
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700",
    "description": "Technikai stílusú prémium outdoor kabát.",
    "sizes": ["S", "M", "L", "XL", "XXL"]
  },
  {
    "id": 23,
    "name": "Minimal Wool Jacket",
    "brand": "COS",
    "category": "Kabát",
    "price": 89990,
    "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700",
    "description": "Letisztult szabású, elegáns átmeneti kabát.",
    "sizes": ["XS", "S", "M", "L", "XL"]
  },
  {
    "id": 24,
    "name": "Leather Shoulder Bag",
    "brand": "Prada",
    "category": "Kiegészítő",
    "price": 499990,
    "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    "description": "Prémium bőr válltáska minimalista dizájnnal.",
    "sizes": ["One Size"]
  },
  {
    "id": 25,
    "name": "Classic Baseball Cap",
    "brand": "Ralph Lauren",
    "category": "Kiegészítő",
    "price": 29990,
    "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700",
    "description": "Klasszikus baseball sapka hímzett logóval.",
    "sizes": ["One Size"]
  },
  {
    "id": 26,
    "name": "Designer Sunglasses",
    "brand": "Saint Laurent",
    "category": "Kiegészítő",
    "price": 129990,
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
    "description": "Elegáns napszemüveg modern kerettel.",
    "sizes": ["One Size"]
  },
  {
    "id": 27,
    "name": "Leather Wallet",
    "brand": "Gucci",
    "category": "Kiegészítő",
    "price": 169990,
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=700",
    "description": "Prémium bőr pénztárca elegáns kidolgozással.",
    "sizes": ["One Size"]
  },
  {
    "id": 28,
    "name": "Minimalist Watch",
    "brand": "Daniel Wellington",
    "category": "Kiegészítő",
    "price": 59990,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    "description": "Letisztult karóra klasszikus számlappal.",
    "sizes": ["One Size"]
  },
  {
    "id": 29,
    "name": "Logo Scarf",
    "brand": "Acne Studios",
    "category": "Kiegészítő",
    "price": 89990,
    "image": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=700",
    "description": "Puha, prémium sál modern megjelenéssel.",
    "sizes": ["One Size"]
  },
  {
    "id": 30,
    "name": "Designer Belt",
    "brand": "Louis Vuitton",
    "category": "Kiegészítő",
    "price": 219990,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb8e2f4f8?w=700",
    "description": "Elegáns bőr öv karakteres csattal.",
    "sizes": ["85", "90", "95", "100", "105", "110"]
  }
]

const server = http.createServer((request, response) => {
    // Egyszerű CORS-beállítás: a böngésző engedélyezi a szerver válaszait.
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");


    if (request.method === "OPTIONS") {

        response.writeHead(204);
        response.end();
        return;
    }
    const staticFiles = {
        "/css/style.css": { file: "style.css", contentType: "text/css; charset=utf-8" },
        "/app.js": { file: "app.js", contentType: "text/javascript; charset=utf-8" },

    };
    const staticFile = staticFiles[request.url];
    console.log(request.method, request.url)
    if (request.method === "GET" && staticFile) {
        fs.readFile(path.join(__dirname, staticFile.file), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("A felület fájljai most nem elérhetők.");
                return;
            }
            response.writeHead(200, { "Content-Type": staticFile.contentType });
            response.end(content);
        });
        return;
    }

    const url = new URL(request.url, "http://localhost:3000");

    if (request.method === "GET" && url.pathname === "/") {
        // TODO: olvasd be a path.join(__dirname, "..", "kod", "index.html") fájlt. kész
        // TODO: siker esetén küldd vissza HTML-ként, hibánál küldj 500-as választ. kész
        if (request.method === "GET" && "index.html") {
            fs.readFile(path.join(__dirname, "index.html"), (error, content) => {
                if (error) {
                    response.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
                    response.end("A felület fájljai most nem elérhetők.");
                    return;
                }
                response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
                response.end(content);
            });
            return;
        }
        return;
    }

    if (request.method === "GET" && request.url.startsWith("/api/products")) {
        const url = new URL(request.url, "http://127.0.0.1:3000");
        response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify(products))
        return;
    }

    if (request.method === "GET" && request.url.startsWith("/api/getcategories")) {
        const url = new URL(request.url, "http://127.0.0.1:3000");

        let categories = [];
        products.forEach(i => {
            if (categories.find((item) => item == i.category) === undefined) {
                categories.push(i.category);
            }
            response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify(products))
        });

        response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify(categories))
        return;
    }

    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Error 404 Page not found.");
    // TODO: minden más útvonalra küldj 404-et és hibaüzenetet folyamatban
});
// function getCategories() {


//     return categories;
// }

server.listen(3000, "127.0.0.1", () => {
    console.log("A szerver fut: http://127.0.0.1:3000");
});
