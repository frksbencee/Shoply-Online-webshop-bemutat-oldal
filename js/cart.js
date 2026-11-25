
function renderCart() {
    const container = document.getElementById("cart-container");

    if (!container) return;

    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <h3>A kosarad jelenleg üres.</h3>
                <p class="text-muted">Nézz körül termékeink között!</p>
                <a href="products.html" class="btn-main">Termékek megtekintése</a>
            </div>
        `;

        document.getElementById("cart-total").textContent = "0 Ft";
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}"
                 onerror="this.src='https://placehold.co/200x200?text=Shoply'">

            <div class="flex-grow-1">
                <h5>${escapeHTML(item.name)}</h5>
                <p>${item.price.toLocaleString("hu-HU")} Ft</p>
            </div>

            <input type="number" min="1" max="99"
                   class="quantity-input"
                   value="${item.quantity}"
                   data-id="${item.id}">

            <strong>${(item.price * item.quantity).toLocaleString("hu-HU")} Ft</strong>

            <button class="btn btn-outline-danger remove-item"
                    data-id="${item.id}">
                ✕
            </button>
        </div>
    `).join("");

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    document.getElementById("cart-total").textContent =
        total.toLocaleString("hu-HU") + " Ft";

    attachCartEvents();
}

function attachCartEvents() {
    document.querySelectorAll(".remove-item").forEach(button => {
        button.addEventListener("click", () => {
            const cart = getCart().filter(
                item => String(item.id) !== button.dataset.id
            );

            saveCart(cart);
            renderCart();
        });
    });

    document.querySelectorAll(".quantity-input").forEach(input => {
        input.addEventListener("change", () => {
            const cart = getCart();

            const item = cart.find(
                product => String(product.id) === input.dataset.id
            );

            if (!item) return;

            const quantity = Number(input.value);

            if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
                input.value = item.quantity;
                alert("A mennyiség 1 és 99 közötti egész szám lehet.");
                return;
            }

            item.quantity = quantity;

            saveCart(cart);
            renderCart();
        });
    });
}

document.addEventListener("DOMContentLoaded", renderCart);
