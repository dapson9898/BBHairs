// Helper: read cart
function readCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function updateCartCount() {
    const count = readCart().reduce(
        (sum, item) => sum + (item.quantity || 1),
        0
    );
    document.getElementById("cartCount").textContent = count;
}

// Render cart items
function renderCart() {
    const tbody = document.querySelector("#cartTable tbody");
    const cart = readCart();
    // console.log(cart);
    tbody.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        tbody.innerHTML =
            '<tr><td colspan="6" class="text-center">Your cart is empty.</td></tr>';
        document.getElementById("cartTotal").textContent = 0;
        return;
    }

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        const tr = document.createElement("tr");
        console.log(item.image)
        tr.innerHTML = `
          <td><img src="${
              item.image || "../wig.jpeg"
          }" class="product-img me-2"> ${item.name}</td>
          <td>
            Length: ${item.variants.length}<br>
            Texture: ${item.variants.texture}<br>
            Color: ${item.variants.color}
            </td>
            <td>₦${item.price.toLocaleString()}</td>
            <td><input type="number" min="1" class="form-control quantityInput" value="${
                item.quantity
            }" data-index="${index}"></td>
            <td id="subtotal${index}">₦${subtotal.toLocaleString()}</td>
            <td><button class="btn btn-danger btn-sm removeBtn" data-index="${index}">Remove</button></td>
            `;
        tbody.appendChild(tr);
    });

    document.getElementById("cartTotal").textContent = total.toLocaleString();

    // Add event listeners
    document.querySelectorAll(".removeBtn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = btn.dataset.index;
            const cart = readCart();
            cart.splice(idx, 1);
            saveCart(cart);
        });
    });

    document.querySelectorAll(".quantityInput").forEach((input) => {
        input.addEventListener("change", () => {
            const idx = input.dataset.index;
            let val = parseInt(input.value);
            if (val < 1) val = 1;
            const cart = readCart();
            cart[idx].quantity = val;
            saveCart(cart);
        });
    });
}

renderCart();
updateCartCount();

let user = JSON.parse(localStorage.getItem("userAddress")) || {}

if (user.length != 0) {
    document.getElementById("nameInput").value = user.name || "";
    document.getElementById("phoneInput").value = user.phone || "";
    document.getElementById("addressInput").value = user.address || "";
}



// Checkout form
document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if(readCart().length = 0){
        alert("Empty cart")
        return
    }
    const name = document.getElementById("nameInput").value.trim();
    const phone = document.getElementById("phoneInput").value.trim();
    const address = document.getElementById("addressInput").value.trim();
    const cart = readCart();
    
    user = {
        name: document.getElementById("nameInput").value,
        phone: document.getElementById("phoneInput").value,
        address: document.getElementById("addressInput").value
    }
    localStorage.setItem("userAddress", JSON.stringify(user))
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    let sumTotal = 0;
    let message = `Hello, I want to place an order.%0A%0A`;
    cart.forEach((item, index) => {
        let subtotal = item.price * item.quantity;
        message += `${index + 1}%0AID: ${item.id}%0AProduct: ${item.name}%0ALength: ${item.variants.length}%0ATexture: ${item.variants.texture}%0AColor: ${item.variants.color}%0AQuantity: ${item.quantity}%0APrice: ₦${subtotal.toLocaleString()}.%0A%0A`;
        console.log(subtotal);
        sumTotal += subtotal;
    });
    message += `DELIVERY DETAILS%0ANAME: ${name}.%0ACONTACT: ${phone}.%0AADDRESS: ${address}.%0A%0A`
    message += `Hence the total is N${sumTotal}.`;
    console.log(message);
    const whatsappLink = `https://wa.me/2348145350042?text=${message}`;
    window.open(whatsappLink, "_blank");
    alert("Order placed successfully!");
    document.getElementById("checkoutFormContainer").classList.remove("show");
    setTimeout(() => {
        localStorage.removeItem("cart");
        renderCart();
        updateCartCount();
    }, 10000);
});
