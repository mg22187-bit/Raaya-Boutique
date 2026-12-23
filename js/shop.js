// SHOP PAGE SCRIPT — Owner: Person B.
// Shows products from data.js with filter + search. Reads ?category=Scrunchies from the URL
// so the home page category cards can link straight to a filtered shop.
let activeFilter = "All";
const grid = document.getElementById("productGrid");
const search = document.getElementById("productSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("productSort");
function renderProducts() {
  const term = search.value.trim().toLowerCase();
  const visible = products.filter(p =>
    (activeFilter === "All" || p.category === activeFilter) &&
    (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term))
  );
    if (sortSelect?.value === "low") visible.sort((a, b) => a.price - b.price);
  if (sortSelect?.value === "high") visible.sort((a, b) => b.price - a.price);
  grid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <div class="product-image-wrap">
        <a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
                ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to your bag">+</button>
      </div>
      <div class="product-info">
        <div><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><p>${p.category}</p></div>
        <span class="product-price">${formatPrice(p.price)}</span>
      </div>
    </article>`).join("")
    : `<div class="empty-state">No little lovelies found. Try another search ♡</div>`;
}

function setFilter(category) {
  activeFilter = category;
  filterButtons.forEach(b => b.classList.toggle("active", b.dataset.filter === category));
  renderProducts();
}

filterButtons.forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));
search.addEventListener("input", renderProducts);
sortSelect?.addEventListener("change", renderProducts);
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = getProduct(button.dataset.add);
  Cart.add(product.id);
  showToast(`${product.name} added to your bag ♡`);
});

const startCategory = new URLSearchParams(location.search).get("category");
setFilter(startCategory || "All");
