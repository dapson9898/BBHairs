let pid;
const urlParams = new URLSearchParams(window.location.search);
pid = urlParams.get("id") - 1;

// Populate page
document.getElementById("productName").textContent = product[pid].name;
document.getElementById("productDesc").textContent = product[pid].description;
document.getElementById("productNameBreadcrumb").textContent = product.name;
document.getElementById("mainImage").src = product[pid].images[0];

const thumbnailContainer = document.getElementById("thumbnailContainer");
product[pid].images.forEach((img, idx) => {
    const thumb = document.createElement("img");
    thumb.src = img;
    thumb.className = "thumbnail" + (idx === 0 ? " selected" : "");
    thumb.addEventListener("click", () => {
        document.getElementById("mainImage").src = img;
        document
            .querySelectorAll(".thumbnail")
            .forEach((t) => t.classList.remove("selected"));
        thumb.classList.add("selected");
    });
    thumbnailContainer.appendChild(thumb);
});

// Populate variants
const lengthSelect = document.getElementById("lengthSelect");
const textureSelect = document.getElementById("textureSelect");
const colorSelect = document.getElementById("colorSelect");

product[pid].variants.length.forEach((v) => {
    const option = document.createElement("option");
    option.value = v.name;
    option.textContent = `${v.name} (+₦${v.price.toLocaleString()})`;
    option.dataset.price = v.price;
    lengthSelect.appendChild(option);
});

product[pid].variants.texture.forEach((v) => {
    const option = document.createElement("option");
    option.value = v.name;
    option.textContent = `${v.name} (+₦${v.price.toLocaleString()})`;
    option.dataset.price = v.price;
    textureSelect.appendChild(option);
});

product[pid].variants.color.forEach((v) => {
    const option = document.createElement("option");
    option.value = v.name;
    option.textContent = `${v.name} (+₦${v.price.toLocaleString()})`;
    option.dataset.price = v.price;
    colorSelect.appendChild(option);
});

function updatePrice() {
    const lengthPrice = parseInt(lengthSelect.selectedOptions[0].dataset.price);
    const texturePrice = parseInt(
        textureSelect.selectedOptions[0].dataset.price
    );
    const colorPrice = parseInt(colorSelect.selectedOptions[0].dataset.price);
    const totalPrice =
        (product[pid].basePrice + lengthPrice + texturePrice + colorPrice) *
        quantityInput.value;
    document.getElementById(
        "productPrice"
    ).textContent = `₦${totalPrice.toLocaleString()}`;
    return totalPrice;
}

lengthSelect.addEventListener("change", updatePrice);
textureSelect.addEventListener("change", updatePrice);
colorSelect.addEventListener("change", updatePrice);
quantityInput.addEventListener("change", updatePrice);

updatePrice();

// Cart functions
function readCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = readCart().reduce(
        (sum, item) => sum + (item.quantity || 1),
        0
    );
    document.getElementById("cartCount").textContent = count;
}

document.getElementById("addToCartBtn").addEventListener("click", () => {
    const quantity = parseInt(document.getElementById("quantityInput").value);
    const selectedVariants = {
        length: lengthSelect.value,
        texture: textureSelect.value,
        color: colorSelect.value,
    };
    const finalPrice = updatePrice();

    const cart = readCart();
    console.log(cart)
    console.log(JSON.stringify(selectedVariants))
    const existing = cart.find((item) =>
            item.id === product[pid].id && JSON.stringify(item.variants) === JSON.stringify(selectedVariants)
    );
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: product[pid].id,
            name: product[pid].name,
            price: finalPrice,
            quantity: quantity,
            image: product[pid].images[0],
            variants: selectedVariants,
        });
    }

    saveCart(cart);
    alert(`${product[pid].name} added to cart!`);
});

// WhatsApp button
document.getElementById("whatsappBtn").addEventListener("click", () => {
    const quantity = parseInt(document.getElementById("quantityInput").value);
    const selectedVariants = {
        length: lengthSelect.value,
        texture: textureSelect.value,
        color: colorSelect.value,
    };
    const finalPrice = updatePrice();

    const message = `Hello, I want to place an order.%0A%0AID: ${
        product[pid].id
    }%0AProduct: ${product[pid].name}%0ALength: ${
        selectedVariants.length
    }%0ATexture: ${selectedVariants.texture}%0AColor: ${
        selectedVariants.color
    }%0AQuantity: ${quantity}%0APrice: ₦${(
        finalPrice * quantity
    ).toLocaleString()}`;

    const whatsappLink = `https://wa.me/2348145350042?text=${message}`;
    window.open(whatsappLink, "_blank");
});

// Login awareness
const user = JSON.parse(localStorage.getItem("user") || "null");
const loginNav = document.getElementById("loginNav");
const profileNav = document.getElementById("profileNav");
if (user) {
    loginNav.classList.add("d-none");
    profileNav.classList.remove("d-none");
    document.getElementById("userName").textContent = user.name;
}

document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("user");
    location.reload();
});

updateCartCount();
