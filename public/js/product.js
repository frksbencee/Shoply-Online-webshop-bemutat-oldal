let detailBox = document.getElementById("product-detail");
let id = new URLSearchParams(window.location.search).get("id");
let product = null;
let selectedSize = "";

if (!id) {
    detailBox.innerHTML = `<div class="notice">Hiányzik a termék azonosítója.<br><a class="text-link" href="products.html">Vissza a termékekhez</a></div>`;
} else {
    fetch("/api/product?id=" + encodeURIComponent(id))
        .then(response => {
            if (!response.ok) throw new Error("Termék nem található");
            return response.json();
        })
        .then(data => {
            product = data;
            showProduct();
        })
        .catch(() => {
            detailBox.innerHTML = `<div class="notice">A termék nem található vagy nem sikerült betölteni.<br><a class="text-link" href="products.html">Vissza a termékekhez</a></div>`;
        });
}

function showProduct() {
    document.title = product.name + " | Shoply";

    let sizeButtons = "";
    for (let i = 0; i < product.sizes.length; i++) {
        let size = product.sizes[i];
        sizeButtons += `<button type="button" class="size-btn" data-size="${size}" onclick="selectSize('${size}', this)" aria-pressed="false">${size}</button>`;
    }

    detailBox.innerHTML = `
        <div class="row g-5">
            <div class="col-md-6">
                <img class="detail-image" src="${product.image}" alt="${product.name}">
            </div>
            <div class="col-md-6">
                <div class="detail-meta">${product.category} - ${product.brand}</div>
                <h1 class="detail-title">${product.name}</h1>
                <div class="detail-price">${formatPrice(product.price)}</div>
                <p class="detail-description">${product.description}</p>

                <div class="detail-label">Méret <span id="selected-size-label"></span></div>
                <div class="mb-3" role="group" aria-label="Méretválasztás">${sizeButtons}</div>

                <div class="detail-add-row">
                    <label for="product-quantity" class="detail-label mb-0">Mennyiség</label>
                    <input id="product-quantity" type="number" min="1" max="99" value="1" class="form-control custom-input product-quantity">
                    <button type="button" id="add-to-cart-button" class="btn-main" onclick="addClicked()">Kosárba</button>
                </div>
                <div id="detail-message" class="detail-message" role="status" aria-live="polite"></div>
            </div>
        </div>`;
}

function selectSize(size, button) {
    selectedSize = size;

    let buttons = document.querySelectorAll(".size-btn");
    buttons.forEach(item => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");

    let label = document.getElementById("selected-size-label");
    if (label) label.textContent = "– kiválasztva: " + size;
}

function addClicked() {
    let message = document.getElementById("detail-message");

    if (!selectedSize) {
        message.textContent = "Előbb válassz méretet.";
        return;
    }

    let quantityInput = document.getElementById("product-quantity");
    let quantity = Math.max(1, Math.min(99, parseInt(quantityInput.value, 10) || 1));
    quantityInput.value = quantity;

    addToCart(product, selectedSize, quantity);
    message.innerHTML = `Hozzáadva a kosárhoz: ${quantity} db. <a class="text-link" href="cart.html">Kosár megnyitása</a>`;
}