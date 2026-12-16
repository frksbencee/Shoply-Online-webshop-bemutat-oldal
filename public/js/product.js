let detailBox = document.getElementById("product-detail");
let id = new URLSearchParams(window.location.search).get("id");
let product = null;
let selectedSize = "";

if (id == null) {
    detailBox.innerHTML = `<div class="notice">Hiányzik a termék azonosítója.<br><a class="text-link" href="products.html">Vissza a termékekhez</a></div>`;
} else {
    fetch("/api/product?id=" + id)
        .then(response => response.json())
        .then(data => {
            // a szerver hiba esetén {error: "..."} objektumot küld
            if (data.error) {
                detailBox.innerHTML = `<div class="notice">${data.error}<br><a class="text-link" href="products.html">Vissza a termékekhez</a></div>`;
                return;
            }
            product = data;
            showProduct();
        })
        .catch(error => {
            detailBox.innerHTML = `<div class="notice">Nem sikerült betölteni a terméket.<br><a class="text-link" href="products.html">Vissza a termékekhez</a></div>`;
        });
}

function showProduct() {
    document.title = product.name + " | Shoply";

    let sizeButtons = "";
    for (let i = 0; i < product.sizes.length; i++) {
        let size = product.sizes[i];
        sizeButtons += `<button type="button" class="size-btn" onclick="selectSize('${size}', this)">${size}</button>`;
    }

    detailBox.innerHTML = `
        <div class="row g-5">
            <div class="col-md-6">
                <img class="detail-image" src="${product.image}" alt="${product.name}">
            </div>
            <div class="col-md-6">
                <div class="detail-meta">${product.category} - ${product.brand}</div>
                <h1 class="detail-title display-6">${product.name}</h1>
                <div class="detail-price">${formatPrice(product.price)}</div>
                <p class="detail-description">${product.description}</p>

                <div class="detail-label">Méret <span id="selected-size-label"></span></div>
                <div class="mb-3">${sizeButtons}</div>

                <div class="detail-add-row">
                    <label for="product-quantity" class="detail-label mb-0">Mennyiség</label>
                    <input id="product-quantity" type="number" min="1" max="99" value="1" class="form-control custom-input product-quantity">
                    <button type="button" class="btn-main" onclick="addClicked()">Kosárba</button>
                </div>
                <div id="detail-message" class="detail-message"></div>
            </div>
        </div>`;
}

function selectSize(size, button) {
    selectedSize = size;

    // a többi gombról levesszük a kijelölést
    let buttons = document.querySelectorAll(".size-btn");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("selected");
    }
    button.classList.add("selected");

    document.getElementById("selected-size-label").textContent = "– kiválasztva: " + size;
}

function addClicked() {
    let message = document.getElementById("detail-message");

    if (selectedSize == "") {
        message.textContent = "Előbb válassz méretet.";
        return;
    }

    let quantityInput = document.getElementById("product-quantity");
    let quantity = checkQuantity(quantityInput.value);
    quantityInput.value = quantity;

    addToCart(product, selectedSize, quantity);
    message.innerHTML = `Hozzáadva a kosárhoz: ${quantity} db. <a class="text-link" href="cart.html">Kosár megnyitása</a>`;
}
