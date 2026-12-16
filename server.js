const http = require("http");
const fs = require("fs");

// a termékek beolvasása a JSON fájlból
const products = JSON.parse(fs.readFileSync("data/products.json", "utf8"));

// fájl típusa a kiterjesztés alapján
function getContentType(fileName) {
    if (fileName.endsWith(".html")) return "text/html; charset=utf-8";
    if (fileName.endsWith(".css")) return "text/css; charset=utf-8";
    if (fileName.endsWith(".js")) return "text/javascript; charset=utf-8";
    if (fileName.endsWith(".jpg")) return "image/jpeg";
    if (fileName.endsWith(".webp")) return "image/webp";
    return "text/plain; charset=utf-8";
}

function sendJson(response, status, data) {
    response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(data));
}

const server = http.createServer((request, response) => {
    console.log(request.method, request.url);

    if (request.method != "GET") {
        sendJson(response, 405, { error: "Csak GET kérések engedélyezettek." });
        return;
    }

    const url = new URL(request.url, "http://127.0.0.1:3000");
    const path = decodeURIComponent(url.pathname);

    // összes termék (keresés, szűrés, rendezés)
    if (path == "/api/products") {
        const search = url.searchParams.get("search");
        const category = url.searchParams.get("category");
        const sort = url.searchParams.get("sort");
        const limit = url.searchParams.get("limit");

        let result = [];
        for (let i = 0; i < products.length; i++) {
            let p = products[i];

            if (category && p.category != category) {
                continue;
            }

            if (search) {
                let text = search.toLowerCase();
                if (!p.name.toLowerCase().includes(text) && !p.brand.toLowerCase().includes(text)) {
                    continue;
                }
            }

            result.push(p);
        }

        if (sort == "price-asc") {
            result.sort((a, b) => a.price - b.price);
        } else if (sort == "price-desc") {
            result.sort((a, b) => b.price - a.price);
        } else if (sort == "name-asc") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort) {
            sendJson(response, 400, { error: "Ismeretlen rendezés: " + sort });
            return;
        }

        if (limit) {
            result = result.slice(0, Number(limit));
        }

        sendJson(response, 200, result);
        return;
    }

    // egy termék id alapján
    if (path == "/api/product") {
        const id = url.searchParams.get("id");

        if (!id) {
            sendJson(response, 400, { error: "Hiányzik a termék azonosítója." });
            return;
        }

        for (let i = 0; i < products.length; i++) {
            if (products[i].id == id) {
                sendJson(response, 200, products[i]);
                return;
            }
        }

        sendJson(response, 404, { error: "Nincs ilyen termék." });
        return;
    }

    // kategóriák listája (mindegyik csak egyszer)
    if (path == "/api/categories") {
        let categories = [];
        for (let i = 0; i < products.length; i++) {
            if (!categories.includes(products[i].category)) {
                categories.push(products[i].category);
            }
        }
        sendJson(response, 200, categories);
        return;
    }

    // minden más: fájl a public mappából
    let fileName = path;
    if (fileName == "/") {
        fileName = "/index.html";
    }
    // a képek útvonala a JSON-ban /public/img/... formában van
    if (fileName.startsWith("/public/")) {
        fileName = fileName.replace("/public", "");
    }

    // ne lehessen a public mappán kívülre lépni
    if (fileName.includes("..")) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Error 404 Page not found.");
        return;
    }

    fs.readFile("public" + fileName, (error, content) => {
        if (error) {
            response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
            response.end("Error 404 Page not found.");
            return;
        }
        response.writeHead(200, { "Content-Type": getContentType(fileName) });
        response.end(content);
    });
});

server.listen(3000, "127.0.0.1", () => {
    console.log("A szerver fut: http://127.0.0.1:3000");
});
