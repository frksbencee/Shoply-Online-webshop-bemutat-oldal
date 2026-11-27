let detailBox = document.getElementById("product-detail");
let id = new URLSearchParams(window.location.search).get("id");
let product = null;
let selectedSize = "";

fetch("/api/product?id=" + id)
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            detailBox.innerHTML = `<div class="notice">${data.error}</div>`;
            return;
        }
        product = data;
        showProduct();
    })
    .catch(error => {
        detailBox.innerHTML = `<div class="notice">A termék betöltése nem sikerült. Fut a szerver?</div>`;
    });

function showProduct() {
    document.title = product.name + " | Shoply";

    let sizeButtons = "";
    for (let i = 0; i < product.sizes.length; i++) {
        let size = product.sizes[i];
        let className = "size-btn";

        if (product.sizes.length === 1) {
            selectedSize = size;
            className = "size-btn selected";
        }

        sizeButtons += `<button class="${className}" onclick="selectSize('${size}', this)">${size}</button>`;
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

                <div class="detail-label">Méret</div>
                <div class="mb-3">${sizeButtons}</div>

                <button class="btn-main" onclick="addClicked()">Kosárba</button>
                <div id="detail-message" class="detail-message"></div>
            </div>
        </div>`;
}

function selectSize(size, button) {
    selectedSize = size;

    let buttons = document.querySelectorAll(".size-btn");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("selected");
    }
    button.classList.add("selected");
}

function addClicked() {
    let message = document.getElementById("detail-message");

    if (selectedSize === "") {
        message.textContent = "Előbb válassz méretet.";
        return;
    }

    addToCart(product, selectedSize);
    message.innerHTML = `Hozzáadva a kosárhoz. <a class="text-link" href="cart.html">Kosár megnyitása</a>`;
}