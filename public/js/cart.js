let itemsBox = document.getElementById("cart-items");
let summaryBox = document.getElementById("cart-summary");

function showCart() {
    let cart = getCart();

    if (cart.length === 0) {
        itemsBox.innerHTML = `<div class="notice">A kosarad üres.<br><a class="text-link" href="products.html">Nézd meg a termékeket</a></div>`;
        summaryBox.innerHTML = "";
        return;
    }

    let html = "";
    let totalPieces = 0;
    let totalPrice = 0;

    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];

        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <div class="cart-meta">${item.brand}, méret: ${item.size}</div>
                    <div>${formatPrice(item.price)} / db</div>
                </div>
                <input type="number" min="1" value="${item.quantity}" class="custom-input quantity-input" onchange="changeQuantity(${i}, this.value)">
                <div class="cart-line-total">${formatPrice(item.price * item.quantity)}</div>
                <button class="cart-remove" onclick="removeItem(${i})">Eltávolítás</button>
            </div>`;

        totalPieces += item.quantity;
        totalPrice += item.price * item.quantity;
    }

    itemsBox.innerHTML = html;
    summaryBox.innerHTML = `
        <div class="cart-summary">
            <div class="summary-line"><span>Termékek száma</span><span>${totalPieces} db</span></div>
            <div class="summary-line summary-total"><span>Végösszeg</span><span>${formatPrice(totalPrice)}</span></div>
            <a class="btn-main d-block text-center mt-4" href="products.html">Vásárlás folytatása</a>
            <button class="cart-remove mt-3" onclick="clearCart()">Kosár ürítése</button>
        </div>`;
}

function changeQuantity(index, value) {
    let cart = getCart();
    let quantity = parseInt(value);

    if (isNaN(quantity) || quantity < 1) {
        quantity = 1;
    }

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
    saveCart([]);
    showCart();
}

showCart();