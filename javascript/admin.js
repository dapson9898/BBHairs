// Load existing products from localStorage OR create empty array
let product = JSON.parse(localStorage.getItem("products")) || [];
// const product = []

// Temp storage
let images = [];
let lengths = [];
let textures = [];
let colors = [];

// Add image
function addImage() {
    let url = document.getElementById("imageInput").value.trim();
    if (!url) return;

    images.push(url);
    document.getElementById("imageInput").value = "";
    renderList("imageList", images);
}

// Add length variant
function addLength() {
    let name = document.getElementById("lengthName").value.trim();
    let price = Number(document.getElementById("lengthPrice").value);

    if (!name) return;

    lengths.push({ name, price });
    document.getElementById("lengthName").value = "";
    document.getElementById("lengthPrice").value = "";
    renderList("lengthList", lengths, true);
}

// Add texture variant
function addTexture() {
    let name = document.getElementById("textureName").value.trim();
    let price = Number(document.getElementById("texturePrice").value);

    if (!name) return;

    textures.push({ name, price });
    document.getElementById("textureName").value = "";
    document.getElementById("texturePrice").value = "";
    renderList("textureList", textures, true);
}

// Add color variant
function addColor() {
    let name = document.getElementById("colorName").value.trim();
    let price = Number(document.getElementById("colorPrice").value);

    if (!name) return;

    colors.push({ name, price });
    document.getElementById("colorName").value = "";
    document.getElementById("colorPrice").value = "";
    renderList("colorList", colors, true);
}

// Display items in UI
function renderList(target, data, isVariant = false) {
    let box = document.getElementById(target);
    box.innerHTML = "";

    data.forEach((item, index) => {
        box.innerHTML += `
            <div class="item">${
                isVariant ? `${item.name} — ₦${item.price}` : item
            }</div>
        `;
    });
}

// Save the new product
function saveProduct() {
    let name = document.getElementById("name").value.trim();
    let basePrice = Number(document.getElementById("basePrice").value);
    let category = document.getElementById("category").value;
    let description = document.getElementById("description").value;
    let hot =
        document.querySelector('input[name="hot"]:checked').value === "true";

    if (!name || !basePrice) {
        alert("Name and Base Price are required");
        return;
    }

    let newProduct = {
        id: String(product.length + 1),
        name,
        basePrice,
        category,
        hot,
        description,
        images: images,
        variants: {
            length: lengths,
            texture: textures,
            color: colors,
        },
    };

    product.push(newProduct);

    // Save to localStorage
    localStorage.setItem("products", JSON.stringify(product));

    document.getElementById("successBox").style.display = "block";

    console.log("Updated Product Array:", product);

    // Reset form temporary arrays
    document.getElementById("name").value = "";
    document.getElementById("basePrice").value = "";
    document.getElementById("category").value = "";
    document.getElementById("description").value = "";
    document.querySelector('input[name="hot"]:checked').value = "false";
    imageInput.value = "./wig.jpeg";
    lengthName.value = 'Length (e.g. 12")';
    lengthPrice.value = "0";
    textureName.value = "Texture (Body Wave)";
    texturePrice.value = "0";
    colorName.value = "Black";
    colorPrice.value = "0";
    images = [];
    lengths = [];
    textures = [];
    colors = [];

    renderList("imageList", []);
    renderList("lengthList", []);
    renderList("textureList", []);
    renderList("colorList", []);
}
