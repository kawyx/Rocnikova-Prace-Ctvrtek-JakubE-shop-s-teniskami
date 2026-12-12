let products = [];
let selectedBrand = "";
let selectedSize = "";
let selectedProduct = null;


fetch("sneakers.json")
    .then(response => response.json())
    .then(data => {
        products = data;
        selectedBrand = "ALL";
        displayProducts(products);
    });

function displayProducts(productList) {
    let productsSection = document.getElementById("products");
    productsSection.innerHTML = "";

    productList.forEach(product => {
        let card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.obrazek}" alt="${product.nazev}">
            <h3>${product.nazev}</h3>
            <p>Sizes: ${product.dostupne_velikosti.join(", ")}</p>
            <p class="price">
                ${product.cena} ${product.mena}
            </p>
            <p class="stock">
                ${product.skladem ? "In-Stock" : "Out-Of-Stock"}
            </p>
        `;

        card.addEventListener("click", function() {
            selectedProduct = product;
            openProductDetail(product);
        });

        productsSection.appendChild(card);
    });
}

let brandButtons = document.querySelectorAll(".categories button");

brandButtons.forEach(button => {
    button.addEventListener("click", function() {

        selectedBrand = this.dataset.brand;

        brandButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        filterProducts();
    });
});

let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    filterProducts();
});

function filterProducts() {
    let searchText = searchInput.value.toLowerCase();

    let filteredProducts = products.filter(product => {
        let matchesBrand = selectedBrand === "" ||
            selectedBrand === "ALL" ||
            product.znacka === selectedBrand;

        let matchesSearch = product.nazev.toLowerCase()
            .includes(searchText);

        return matchesBrand && matchesSearch;
    });

    displayProducts(filteredProducts);
}


