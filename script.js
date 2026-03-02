document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("nav ul li a");
    navLinks.forEach((link) => {
        link.addEventListener("mouseover", () => {
            link.style.color = "#FFD700";
        });
        link.addEventListener("mouseout", () => {
            link.style.color = "white";
        });
    });

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const responseMessage = document.getElementById("responseMessage");
            responseMessage.textContent = "Merci pour votre message ! Nous vous répondrons bientôt.";
            contactForm.reset();
        });
    }

    const searchBar = document.getElementById("search-bar");
    if (searchBar) {
        searchBar.addEventListener("input", searchProduct);
    }

    const urlParams = new URLSearchParams(window.location.search);
    const product = urlParams.get("product");
    const price = urlParams.get("price");

    const productInfo = document.getElementById("product-info");
    if (product && price && productInfo) {
        productInfo.innerText = `Produit : ${product} - Prix : ${price} CFA`;
    }

    const paymentForm = document.getElementById("paymentForm");
    if (paymentForm) {
        paymentForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("name")?.value;
            const phone = document.getElementById("phone")?.value;
            const paymentMethod = document.getElementById("paymentMethod")?.value;

            const whatsappMessage = `Nouvelle commande :\nProduit : ${product}\nPrix : ${price} CFA\nNom : ${name}\nTéléphone : ${phone}\nMode de paiement : ${paymentMethod}`;
            const whatsappURL = `https://wa.me/22954561133?text=${encodeURIComponent(whatsappMessage)}`;

            window.location.href = whatsappURL;
        });
    }
});

function redirigerPaiement(produit, prix) {
    window.location.href = `paiement.html?product=${encodeURIComponent(produit)}&price=${encodeURIComponent(prix)}`;
}

function searchProduct() {
    const searchQuery = document.getElementById("search-bar")?.value.toLowerCase() || "";
    const products = document.querySelectorAll(".product");

    products.forEach((product) => {
        const productName = product.querySelector("h3")?.innerText.toLowerCase() || "";
        product.classList.toggle("hidden", !productName.includes(searchQuery));
    });
}
