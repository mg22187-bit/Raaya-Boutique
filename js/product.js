const detail = document.getElementById("productDetail");
const id = new URLSearchParams(window.location.search).get("id");
const product = getProduct(id);

if (!product) {
  detail.innerHTML = `
    <h1>Product not found</h1>
    <p>Sorry, we couldn't find that piece.</p>
    <a class="back-link" href="shop.html">← Back to shop</a>`;
} else {
  document.title = product.name + " — Raaya Boutique";
  detail.innerHTML = `
    <a class="back-link" href="shop.html">← Back to shop</a>
    <div class="product-detail">
      <div class="detail-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="detail-info">
        <p class="detail-category">${product.category}</p>
        <h1>${product.name}</h1>
        <p class="detail-price">${formatPrice(product.price)}</p>
        <p class="detail-desc">${product.description}</p>
        <button id="addToBag" class="detail-btn" type="button">Add to bag</button>
      </div>
    </div>`;

  document.getElementById("addToBag").addEventListener("click", () => {
    Cart.add(product.id);
    showToast(product.name + " added to your bag");
  });
}
