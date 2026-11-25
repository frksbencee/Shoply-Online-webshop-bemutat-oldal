
const API_URL = "/api/products";

let allProducts = [];

async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Nem sikerült betölteni a termékeket.");
        }

        allProducts = await response.json();

        renderFeaturedProducts();
        renderProducts();
        renderProductDetail();

    } catch (error) {
        console.error(error);

        const containers = [
            "featured-products",
            "products-container",
            "product-detail"
        ];

        containers.forEach(id => {
            const element = document.getElementById(id);

            if (element) {
                element.innerHTML =
                    '<p class="text-danger">A termékek betöltése sikertelen. Próbáld újra később!</p>';
            }
        });
    }
}

function createProductCard(product) {
    return `
        <div class="col-6 col-lg-4">
            <div class="product-card">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" class="product-image"
                         alt="${product.name}"
                         onerror="this.src='https://placehold.co/600x600?text=Shoply'">
                </a>

                <div class="product-info">
                    <p class="product-category">${product.category}</p>
                    <h3>${escapeHTML(product.name)}</h3>
                    <p class="product-price">${Number(product.price).toLocaleString("hu-HU")} Ft</p>

                    <button class="add-cart" data-product-id="${product.id}">
                        Kosárba teszem +
                    </button>
                </div>
            </div>
        </div>
    `;
}

function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
}

function attachCartButtons() {
    document.querySelectorAll(".add-cart").forEach(button => {
        button.addEventListener("click", () => {
            const product = allProducts.find(
                item => String(item.id) === button.dataset.productId
            );

            if (product) {
                addToCart(product);
            }
        });
    });
}

function renderFeaturedProducts() {
    const container = document.getElementById("featured-products");

    if (!container) return;

    container.innerHTML = allProducts.slice(0, 3)
        .map(createProductCard).join("");

    attachCartButtons();
}

function renderProducts() {
    const container = document.getElementById("products-container");

    if (!container) return;

    const search = document.getElementById("search-input");
    const category = document.getElementById("category-filter");
    const sort = document.getElementById("sort-filter");

    let filtered = [...allProducts];

    if (search && search.value.trim()) {
        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(search.value.trim().toLowerCase())
        );
    }

    if (category && category.value) {
        filtered = filtered.filter(product =>
            product.category === category.value
        );
    }

    if (sort && sort.value === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort && sort.value === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    }

    const count = document.getElementById("result-count");

    if (count) {
        count.textContent = `${filtered.length} termék található`;
    }

    if (filtered.length === 0) {
        container.innerHTML =
            '<div class="col-12"><p>Nem található a keresésnek megfelelő termék.</p></div>';
        return;
    }

    container.innerHTML = filtered.map(createProductCard).join("");

    attachCartButtons();
}

function renderProductDetail() {
    const container = document.getElementById("product-detail");

    if (!container) return;

    const id = new URLSearchParams(window.location.search).get("id");

    const product = allProducts.find(item => String(item.id) === id);

    if (!product) {
        container.innerHTML = "<p>A keresett termék nem található.</p>";
        return;
    }

    container.innerHTML = `
        <div class="row align-items-center g-5">
            <div class="col-md-6">
                <img src="${product.image}" class="img-fluid rounded"
                     alt="${product.name}"
                     onerror="this.src='https://placehold.co/600x600?text=Shoply'">
            </div>

            <div class="col-md-6">
                <span class="eyebrow">${escapeHTML(product.category)}</span>
                <h1 class="page-title">${escapeHTML(product.name)}</h1>
                <p>${escapeHTML(product.description || "Minőségi termék a Shoply kínálatából.")}</p>
                <h3 class="mb-4">${Number(product.price).toLocaleString("hu-HU")} Ft</h3>
                <button class="btn-main" id="detail-add-cart">
                    Kosárba teszem +
                </button>
            </div>
        </div>
    `;

    document.getElementById("detail-add-cart").addEventListener("click", () => {
        addToCart(product);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const search = document.getElementById("search-input");
    const category = document.getElementById("category-filter");
    const sort = document.getElementById("sort-filter");

    search?.addEventListener("input", renderProducts);
    category?.addEventListener("change", renderProducts);
    sort?.addEventListener("change", renderProducts);

    loadProducts();
});
