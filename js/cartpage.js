// CART PAGE — Owner: Person C
const cartContent = document.getElementById("cartContent");

// Draws the whole bag again from what is saved in the cart.
function renderCart() {
  const items = Cart.getItems();

  if (items.length === 0) {
    cartContent.innerHTML = `
      <div class="empty-bag">
        <h2>Your bag is empty</h2>
        <p>Find something lovely in the shop.</p>
        <a class="button button-dark" href="shop.html">Go to shop</a>
      </div>`;
    return;
  }

  const rows = items.map(({ product, qty, lineTotal }) => `
    <li class="cart-item">
      <img src="${product.image}" alt="${product.name}">
      <div class="cart-info">
        <h3>${product.name}</h3>
        <p>${formatPrice(product.price)}</p>
        <div class="qty">
          <button data-action="minus" data-id="${product.id}" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button data-action="plus" data-id="${product.id}" aria-label="Increase quantity">+</button>
          <button class="remove" data-action="remove" data-id="${product.id}">Remove</button>
        </div>
      </div>
      <strong>${formatPrice(lineTotal)}</strong>
    </li>`).join("");

  cartContent.innerHTML = `
    <h2>Your bag</h2>
    <ul class="cart-list">${rows}</ul>
    <div class="cart-total"><span>Total</span><strong>${formatPrice(Cart.total())}</strong></div>
    <a class="button button-dark" href="checkout.html">Proceed to checkout</a>`;
}

// One click listener handles every +, − and Remove button.
cartContent.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  const item = Cart.getItems().find(i => i.product.id === id);
  if (!item) return;

  if (button.dataset.action === "plus") Cart.setQty(id, item.qty + 1);
  if (button.dataset.action === "minus") Cart.setQty(id, item.qty - 1);
  if (button.dataset.action === "remove") Cart.remove(id);
});

document.addEventListener("cart:updated", renderCart);
renderCart();
