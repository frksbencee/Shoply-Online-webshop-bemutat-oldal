let grid = document.getElementById("products-grid");
let searchInput = document.getElementById("search");
let categorySelect = document.getElementById("category");
let sortSelect = document.getElementById("sort");
let resultInfo = document.getElementById("result-info");

function loadProducts() {
    let url = "/api/products?search=" + searchInput.value + "&category=" + categorySelect.value + "&sort=" + sortSelect.value;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                resultInfo.textContent = "";
                showMessage(grid, data.error);
                return;
            }

            resultInfo.textContent = data.length + " termék";

            if (data.length === 0) {
                showMessage(grid, "Nincs a keresésnek megfelelő termék.");
                return;
            }

            grid.innerHTML = "";
            for (let i = 0; i < data.length; i++) {
                grid.innerHTML += createCard(data[i]);
            }
        })
        .catch(error => {
            resultInfo.textContent = "";
            showMessage(grid, "A termékek betöltése nem sikerült. Fut a szerver?");
        });
}

fetch("/api/categories")
    .then(response => response.json())
    .then(categories => {
        for (let i = 0; i < categories.length; i++) {
            categorySelect.innerHTML += `<option value="${categories[i]}">${categories[i]}</option>`;
        }

        // ha a főoldalról egy kategóriára kattintottak, azt választjuk ki
        let fromUrl = new URLSearchParams(window.location.search).get("category");
        if (fromUrl != null) {
            categorySelect.value = fromUrl;
        }

        loadProducts();
    })
    .catch(error => {
        loadProducts();
    });