let featuredBox = document.getElementById("featured-products");

fetch("/api/products?limit=4")
    .then(response => response.json())
    .then(products => {
        featuredBox.innerHTML = "";
        for (let i = 0; i < products.length; i++) {
            featuredBox.innerHTML += createCard(products[i]);
        }
    })
    .catch(error => {
        showMessage(featuredBox, "A termékek betöltése nem sikerült. Fut a szerver?");
    });