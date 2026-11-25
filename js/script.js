
function getCart() {
    return JSON.parse(localStorage.getItem("shoply-cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("shoply-cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    document.querySelectorAll("#cart-count").forEach(element => {
        element.textContent = count;
    });
}

function addToCart(product) {
    const cart = getCart();

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
    alert("A termék bekerült a kosárba!");
}

document.addEventListener("DOMContentLoaded", updateCartCount);
