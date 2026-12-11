function formatPrice(price) {
    return price.toLocaleString("hu-HU") + " Ft";
}

function showMessage(box, message) {
    box.innerHTML = `<div class="col-12"><div class="notice">${message}</div></div>`;
}

function getCart() {
    try {
        let cart = JSON.parse(localStorage.getItem("cart") || "[]");
        if (!Array.isArray(cart)) return [];

        return cart
            .filter(item => item && item.id && item.name && item.size)
            .map(item => ({
                id: Number(item.id),
                name: String(item.name),
                brand: String(item.brand || ""),
                price: Number(item.price) || 0,
                image: String(item.image || ""),
                size: String(item.size),
                quantity: Math.max(1, Math.min(99, parseInt(item.quantity, 10) || 1))
            }));
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product, size, amount = 1) {
    if (!product || !size) return;

    let cart = getCart();
    let quantity = Math.max(1, Math.min(99, parseInt(amount, 10) || 1));

    let found = cart.find(item => item.id === product.id && item.size === size);
    if (found) {
        found.quantity = Math.min(99, found.quantity + quantity);
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.image,
            size: size,
            quantity: quantity
        });
    }

    saveCart(cart);
}

function updateCartCount() {
    let cart = getCart();
    let count = cart.reduce((sum, item) => sum + item.quantity, 0);

    let cartCount = document.getElementById("cart-count");
    if (cartCount) cartCount.textContent = count;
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