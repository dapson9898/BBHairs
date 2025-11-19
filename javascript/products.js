const categories = [...new Set(product.map((p) => p.category))];

function renderHotSales() {
    const container = document.getElementById("hotSalesContainer");
    //   console.log(categories);

    container.innerHTML = "";
    product
        .filter((p) => p.hot)
        .forEach((p) => {
            container.innerHTML += generateCard(p);
        });
}

function renderCategories() {
    const tabs = document.getElementById("categoryTabs");
    const content = document.getElementById("categoryContent");

    tabs.innerHTML = "";
    content.innerHTML = "";

    categories.forEach((cat, idx) => {
        tabs.innerHTML += `
          <li class="nav-item">
            <a class="nav-link ${
                idx === 0 ? "active" : ""
            }" data-bs-toggle="tab" href="#cat${idx}">${cat}</a>
            </li>`;
        console.log(cat);

        let items = product.filter((p) => p.category === cat);

        let cards = items.map((p) => generateCard(p)).join("");

        content.innerHTML += `
          <div class="tab-pane fade ${
              idx === 0 ? "show active" : ""
          }" id="cat${idx}">
            <div class="row">${cards}</div>
          </div>`;
    });
}

function generateCard(p) {
    // console.log(p.id)
    return `
        <div class="col-md-3 mb-4">
          <div class="card product-card">
            <img src="${p.images[0]}" class="card-img-top" />
            <div class="card-body">
              <h6 class="card-title">${p.name}</h6>
              <p class="fw-bold">₦${p.basePrice.toLocaleString()}</p>
              <a href="product.html?id=${
                  p.id
              }" class="btn btn-dark w-100">View</a>
            </div>
          </div>
        </div>`;
}

// SEARCH FUNCTION
document.getElementById("searchInput").addEventListener("input", function () {
    const term = this.value.toLowerCase();
    const all = product.filter((p) => p.name.toLowerCase().includes(term));

    const container = document.getElementById("hotSalesContainer");
    container.innerHTML = all.map((p) => generateCard(p)).join("");
});

// Init Render
renderHotSales();
renderCategories();
