function formatPrice(price) {
    return price.toLocaleString("hu-HU") + " Ft";
}

function showMessage(box, message) {
    box.innerHTML = `<div class="col-12"><div class="notice">${message}</div></div>`;
}

function getCart() {
    let cart = localStorage.getItem("cart");
    if (cart === null) {
        return [];
    }
    return JSON.parse(cart);
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product, size) {
    let cart = getCart();
    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id && cart[i].size === size) {
            cart[i].quantity++;
            found = true;
        }
    }

    if (!found) {
        cart.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.image,
            size: size,
            quantity: 1
        });
    }

    saveCart(cart);
}

function updateCartCount() {
    let cart = getCart();
    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        count += cart[i].quantity;
    }

    document.getElementById("cart-count").textContent = count;
}

function createCard(product) {
    return `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="product-card">
                <a class="product-media" href="product.html?id=${product.id}">
                    <span class="product-tag">${product.category}</span>
                    <img class="product-image" src="${product.image}" alt="${product.name}">
                </a>
                <div class="product-info">
                    <div class="product-brand">${product.brand}</div>
                    <h3>${product.name}</h3>
                    <div class="product-price">${formatPrice(product.price)}</div>
                    <a class="card-button" href="product.html?id=${product.id}">Részletek</a>
                </div>
            </div>
        </div>`;
}

updateCartCount();