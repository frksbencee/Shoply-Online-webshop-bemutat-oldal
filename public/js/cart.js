let itemsBox = document.getElementById("cart-items");
let summaryBox = document.getElementById("cart-summary");

function showCart() {
    let cart = getCart();

    if (cart.length === 0) {
        itemsBox.innerHTML = `<div class="notice">A kosarad üres.<br><a class="text-link" href="products.html">Nézd meg a termékeket</a></div>`;
        summaryBox.innerHTML = "";
        updateCartCount();
        return;
    }

    let html = "";
    let totalPieces = 0;
    let totalPrice = 0;

    cart.forEach((item, index) => {
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <div class="cart-meta">${item.brand}${item.brand ? ", " : ""}méret: ${item.size}</div>
                    <div>${formatPrice(item.price)} / db</div>
                </div>
                <div class="quantity-control" aria-label="Mennyiség">
                    <button type="button" onclick="changeQuantity(${index}, ${item.quantity - 1})" aria-label="Mennyiség csökkentése" ${item.quantity <= 1 ? "disabled" : ""}>−</button>
                    <input type="number" min="1" max="99" value="${item.quantity}" class="quantity-input" aria-label="Mennyiség" onchange="changeQuantity(${index}, this.value)">
                    <button type="button" onclick="changeQuantity(${index}, ${item.quantity + 1})" aria-label="Mennyiség növelése" ${item.quantity >= 99 ? "disabled" : ""}>+</button>
                </div>
                <div class="cart-line-total">${formatPrice(item.price * item.quantity)}</div>
                <button type="button" class="cart-remove" onclick="removeItem(${index})">Eltávolítás</button>
            </div>`;

        totalPieces += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    let shippingMessage = totalPrice >= 50000
        ? "Az ingyenes szállítás már aktiválva van."
        : `Még ${formatPrice(50000 - totalPrice)} a szállításig.`;

    itemsBox.innerHTML = html;
    summaryBox.innerHTML = `
        <div class="cart-summary">
            <div class="summary-line"><span>Termékek száma</span><span>${totalPieces} db</span></div>
            <div class="summary-shipping">${shippingMessage}</div>
            <div class="summary-line summary-total"><span>Végösszeg</span><span>${formatPrice(totalPrice)}</span></div>
            <a class="btn-main d-block text-center mt-4" href="products.html">Vásárlás folytatása</a>
            <button type="button" class="cart-remove mt-3" onclick="clearCart()">Kosár ürítése</button>
        </div>`;
}

function changeQuantity(index, value) {
    let cart = getCart();
    if (!cart[index]) return;

    let quantity = Math.max(1, Math.min(99, parseInt(value, 10) || 1));
    cart[index].quantity = quantity;
    saveCart(cart);
    showCart();
}

function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    showCart();
}

function clearCart() {
    if (!window.confirm("Biztosan üríteni szeretnéd a kosarat?")) return;
    saveCart([]);
    showCart();
}

window.addEventListener("storage", showCart);
showCart();