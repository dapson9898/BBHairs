// Sample products
const products = [
    {
        id: "1",
        name: "Body Wave Wig",
        basePrice: 45000,
        category: "Wigs",
        hot: false,
        description: "Premium human hair bundle, silky soft and durable.",
        images: ["./wig.jpeg", "./wig.jpeg", "./wig.jpeg"],
        variants: {
            length: [
                { name: '12"', price: 12000 },
                { name: '14"', price: 14000 },
                { name: '18"', price: 18000 },
                { name: '20"', price: 20000 },
            ],
            texture: [
                { name: "Body Wave", price: 0 },
                { name: "Bone Straight", price: 2000 },
                { name: "Deep Wave", price: 1500 },
            ],
            color: [
                { name: "Natural", price: 0 },
                { name: "Bleach Blonde", price: 3000 },
                { name: "Brown", price: 1000 },
            ],
        },
    },
    {
        id: "2",
        name: "Straight HD Closure",
        basePrice: 18000,
        category: "Closures",
        hot: false,
        description: "Premium human hair bundle, silky soft and durable.",
        images: ["./wig.jpeg", "./wig.jpeg", "./wig.jpeg"],
        variants: {
            length: [
                { name: '12"', price: 12000 },
                { name: '14"', price: 14000 },
                { name: '18"', price: 18000 },
                { name: '20"', price: 20000 },
            ],
            texture: [
                { name: "Body Wave", price: 0 },
                { name: "Bone Straight", price: 2000 },
                { name: "Deep Wave", price: 1500 },
            ],
            color: [
                { name: "Natural", price: 0 },
                { name: "Bleach Blonde", price: 3000 },
                { name: "Brown", price: 1000 },
            ],
        },
    },
];

const productGrid = document.getElementById("productGrid");

function renderProducts() {
    productGrid.innerHTML = "";
    products.forEach((p) => {
        const div = document.createElement("div");
        div.className = "col-6 col-md-3";
        div.innerHTML = `
          <div class="card product-card h-100">
            <img src="${p.images[0]}" class="card-img-top" alt="${p.name}">
            <div class="card-body d-flex flex-column">
              <h6 class="card-title">${p.name}</h6>
              <p class="card-text fw-bold">₦${p.basePrice.toLocaleString()}</p>
              <button class="btn btn-sm btn-primary mt-auto" onclick="addToCart('${
                  p.id
              }')">Add to Cart</button>
            </div>
          </div>
        `;
        productGrid.appendChild(div);
    });
}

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

function addToCart(productId) {
    const product = products.find((p) => p.id === productId);
    const cart = readCart();
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        productId--;
        cart.push({
            id: products[productId].id,
            name: products[productId].name,
            price: products[productId].basePrice,
            quantity: 1,
            image: products[productId].images[0],
            variants: {
                length: products[productId].variants.length[0].name,
                texture: products[productId].variants.texture[0].name,
                color: products[productId].variants.color[0].name,
            },
        });
    }
    saveCart(cart);
    alert(`${product.name} added to cart!`);
}

renderProducts();
updateCartCount();
