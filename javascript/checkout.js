// Helper: read cart
function readCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}

function updateCartCount() {
    const count = readCart().reduce(
        (sum, item) => sum + (item.quantity || 1),
        0
    );
    document.getElementById("cartCount").textContent = count;
}

// Render cart items in checkout
function renderCheckout() {
    const tbody = document.querySelector("#checkoutTable tbody");
    const cart = readCart();
    tbody.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        tbody.innerHTML =
            '<tr><td colspan="5" class="text-center">Your cart is empty.</td></tr>';
        document.getElementById("checkoutTotal").textContent = 0;
        return;
    }

    cart.forEach((item) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><img src="${
              item.image || "https://via.placeholder.com/80"
          }" class="product-img me-2"> ${item.name}</td>
          <td>
            Length: ${item.variants.length}<br>
            Texture: ${item.variants.texture}<br>
            Color: ${item.variants.color}
          </td>
          <td>₦${item.price.toLocaleString()}</td>
          <td>${item.quantity}</td>
          <td>₦${subtotal.toLocaleString()}</td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById("checkoutTotal").textContent =
        total.toLocaleString();
}

renderCheckout();
updateCartCount();

// Prefill customer details if logged in
const user = JSON.parse(localStorage.getItem("user") || "null");
if (user) {
    document.getElementById("nameInput").value = user.name || "";
    document.getElementById("phoneInput").value = user.phone || "";
    document.getElementById("addressInput").value = user.address || "";
    document.getElementById("loginNav").classList.add("d-none");
    document.getElementById("profileNav").classList.remove("d-none");
    document.getElementById("userName").textContent = user.name;
}

document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("user");
    location.reload();
});

// Checkout form submission
document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("nameInput").value;
    const phone = document.getElementById("phoneInput").value;
    const address = document.getElementById("addressInput").value;
    const cart = readCart();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push({
        customer: { name, phone, address },
        items: cart,
        total,
        date: new Date().toISOString(),
    });
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");
    renderCheckout();
    updateCartCount();
    alert("Order placed successfully! Thank you for shopping with B B Hair.");
});
