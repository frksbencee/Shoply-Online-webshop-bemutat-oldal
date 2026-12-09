const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const products = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "products.json"), "utf8"));

const html = "text/html; charset=utf-8";
const css = "text/css; charset=utf-8";
const js = "text/javascript; charset=utf-8";

const staticFiles = {
    "/": { file: "index.html", contentType: html },
    "/index.html": { file: "index.html", contentType: html },
    "/products.html": { file: "products.html", contentType: html },
    "/product.html": { file: "product.html", contentType: html },
    "/cart.html": { file: "cart.html", contentType: html },
    "/css/style.css": { file: "css/style.css", contentType: css },
    "/js/script.js": { file: "js/script.js", contentType: js },
    "/js/home.js": { file: "js/home.js", contentType: js },
    "/js/products.js": { file: "js/products.js", contentType: js },
    "/js/product.js": { file: "js/product.js", contentType: js },
    "/js/cart.js": { file: "js/cart.js", contentType: js },
    "/public/img/af1.jpg": {
        file: "img/af1.jpg",
        contentType: "image/jpeg"
    },
    "/public/img/samba-og.jpg": {
        file: "img/samba-og.jpg",
        contentType: "image/jpeg"
    },
    "/public/img/balenciaga-triple-s.jpg": {
        file: "img/balenciaga-triple-s.jpg",
        contentType: "image/jpeg"
    },
    "/public/img/prada-leather-sneaker.jpg": {
        file: "img/prada-leather-sneaker.jpg",
        contentType: "image/jpeg"
    },
    "/public/img/new-balance-574.jpg": {
        file: "img/new-balance-574.jpg",
        contentType: "image/jpeg"
    },
    "/public/img/gucci-loafer.webp": {
        file: "img/gucci-loafer.webp",
        contentType: "image/webp"
    },
    "/public/img/puma-speedcat.webp": {
        file: "img/puma-speedcat.webp",
        contentType: "image/webp"
    },
    "/public/img/saint-laurent-chelsea.jpg": {
        file: "img/saint-laurent-chelsea.jpg",
        contentType: "image/jpeg"
    },
    "/public/img/north-face-puffer.webp": {
        file: "img/north-face-puffer.webp",
        contentType: "image/webp"
    },
    "/public/img/ralph-lauren-chinos.webp": {
        file: "img/ralph-lauren-chinos.webp",
        contentType: "image/webp"
    },
    "/public/img/carhartt-wip-cargo.jpg": {
        file: "img/carhartt-wip-cargo.jpg",
        contentType: "image/jpg"
    },
    "/public/img/gucci-denim.webp": {
        file: "img/gucci-denim.webp",
        contentType: "image/webp"
    },
    "/public/img/prada-leather-pants.webp": {
        file: "img/prada-leather-pants.webp",
        contentType: "image/webp"
    },
    "/public/img/arc-teryx-jacket.jpg": {
        file: "img/arc-teryx-jacket.jpg",
        contentType: "image/jpg"
    },
    "/public/img/levis-denim-jacket.webp": {
        file: "img/levis-denim-jacket.webp",
        contentType: "image/webp"
    },
    "/public/img/acne-studios-scarf.webp": {
        file: "img/acne-studios-scarf.webp",
        contentType: "image/webp"
    },




};

function sendJson(response, status, data) {
    response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(data));
}

const server = http.createServer((request, response) => {
    console.log(request.method, request.url);

    if (request.method !== "GET") {
        sendJson(response, 405, { error: "Csak GET kérések engedélyezettek." });
        return;
    }

    const url = new URL(request.url, "http://127.0.0.1:3000");
    const staticFile = staticFiles[url.pathname];

    if (staticFile) {
        fs.readFile(path.join(__dirname, "public", staticFile.file), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("A fájl most nem elérhető.");
                return;
            }
            response.writeHead(200, { "Content-Type": staticFile.contentType });
            response.end(content);
        });
        return;
    }

    if (url.pathname === "/api/products") {
        const search = url.searchParams.get("search");
        const category = url.searchParams.get("category");
        const sort = url.searchParams.get("sort");
        const limit = url.searchParams.get("limit");

        let result = products.slice();

        if (category) {
            result = result.filter(p => p.category === category);
        }

        if (search) {
            result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
        }

        if (sort === "price-asc") {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === "price-desc") {
            result.sort((a, b) => b.price - a.price);
        } else if (sort === "name-asc") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort) {
            sendJson(response, 400, { error: "Ismeretlen rendezés: " + sort });
            return;
        }

        if (limit && Number(limit) > 0) {
            result = result.slice(0, Number(limit));
        }

        sendJson(response, 200, result);
        return;
    }

    if (url.pathname === "/api/product") {
        const id = url.searchParams.get("id");

        if (!id) {
            sendJson(response, 400, { error: "Hiányzik a termék azonosítója." });
            return;
        }

        const product = products.find(p => p.id === Number(id));

        if (product === undefined) {
            sendJson(response, 404, { error: "Nincs ilyen termék." });
            return;
        }

        sendJson(response, 200, product);
        return;
    }

    if (url.pathname === "/api/categories") {
        let categories = [];
        products.forEach(p => {
            if (categories.find((item) => item == p.category) === undefined) {
                categories.push(p.category);
            }
        });
        sendJson(response, 200, categories);
        return;
    }

    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Error 404 Page not found.");
});

server.listen(3000, "127.0.0.1", () => {
    console.log("A szerver fut: http://127.0.0.1:3000");
});