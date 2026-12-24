// CHECKOUT PAGE — Owner: Person C
const checkoutContent = document.getElementById("checkoutContent");

function renderCheckout() {
  const items = Cart.getItems();

  if (items.length === 0) {
    checkoutContent.innerHTML = `
      <div class="empty-bag">
        <h2>Nothing to check out</h2>
        <p>Your bag is empty.</p>
        <a class="button button-dark" href="shop.html">Go to shop</a>
      </div>`;
    return;
  }

  const summary = items.map(({ product, qty, lineTotal }) => `
    <li><span>${product.name} × ${qty}</span><span>${formatPrice(lineTotal)}</span></li>`).join("");

  checkoutContent.innerHTML = `
    <h2>Checkout</h2>
    <div class="checkout-grid">
      <form id="checkoutForm" novalidate>
        <label>Full name <input name="name" autocomplete="name"><small></small></label>
        <label>Phone <input name="phone" type="tel" placeholder="0771234567" autocomplete="tel"><small></small></label>
        <label>Email <input name="email" type="email" autocomplete="email"><small></small></label>
        <label>Delivery address <textarea name="address" rows="3"></textarea><small></small></label>
        <label>Payment method
          <select name="payment">
            <option value="">Choose one</option>
            <option>Cash on delivery</option>
            <option>Bank transfer</option>
          </select><small></small>
        </label>
        <button class="button button-dark" type="submit">Place order</button>
      </form>
      <aside class="summary">
        <h3>Order summary</h3>
        <ul>${summary}</ul>
        <div class="cart-total"><span>Total</span><strong>${formatPrice(Cart.total())}</strong></div>
      </aside>
    </div>`;

  document.getElementById("checkoutForm").addEventListener("submit", placeOrder);

  // Hide a field's error message as soon as the user starts fixing it.
  document.getElementById("checkoutForm").addEventListener("input", event => {
    event.target.closest("label").querySelector("small").textContent = "";
  });
}

// Returns an error message, or "" when the value is fine.
function checkField(name, value) {
  if (name === "name" && value.length < 2) return "Please enter your name.";
  if (name === "phone" && !/^(0|\+94)\d{9}$/.test(value.replace(/[\s-]/g, ""))) return "Enter a valid phone number.";
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email.";
  if (name === "address" && value.length < 10) return "Please enter your full address.";
  if (name === "payment" && value === "") return "Choose a payment method.";
  return "";
}

function placeOrder(event) {
  event.preventDefault(); // stop the page from reloading
  const form = event.target;
  let valid = true;

  ["name", "phone", "email", "address", "payment"].forEach(name => {
    const field = form.elements[name];
    const message = checkField(name, field.value.trim());
    field.closest("label").querySelector("small").textContent = message;
    if (message) valid = false;
  });
  if (!valid) return;

  const orderNumber = "RB" + Date.now().toString().slice(-6);
  checkoutContent.innerHTML = `
    <div class="empty-bag">
      <h2>Thank you!</h2>
      <p>Your order <strong>${orderNumber}</strong> has been received.</p>
      <p>This is a demo checkout. No payment was taken.</p>
      <a class="button button-dark" href="index.html">Back to home</a>
    </div>`;
  Cart.clear();
  window.scrollTo(0, 0);
}

renderCheckout();
