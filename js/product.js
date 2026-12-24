const detail = document.getElementById("productDetail");
const id = new URLSearchParams(window.location.search).get("id");
const product = getProduct(id);

if (!product) {
  detail.innerHTML = `
    <h1>Product not found</h1>
    <p>Sorry, we couldn't find that piece.</p>
    <a href="shop.html">← Back to shop</a>`;
} else {
  document.title = product.name + " — Raaya Boutique";
  detail.innerHTML = `
    <a href="shop.html">← Back to shop</a>
    <div class="product-detail">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <p class="eyebrow">${product.category}</p>
        <h1>${product.name}</h1>
        <p>${formatPrice(product.price)}</p>
        <p>${product.description}</p>
        <button id="addToBag" type="button">Add to bag</button>
      </div>
    </div>`;

  const button = document.getElementById("addToBag");
  button.addEventListener("click", () => {
    Cart.add(product.id);
    button.textContent = "Added ✓";
    setTimeout(() => { button.textContent = "Add to bag"; }, 1500);
  });
}
