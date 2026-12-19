// CART LOGIC — Owner: Person C. Written first by Person A so every page can use it.
// The cart is saved in localStorage as [{ id, qty }], so it survives page changes.
//
// How to use it on any page (load data.js and cart.js first):
//   Cart.add(3)            add one of product 3
//   Cart.add(3, 2)         add two
//   Cart.setQty(3, 5)      set quantity (0 removes it)
//   Cart.remove(3)         remove the product
//   Cart.clear()           empty the cart (use after checkout)
//   Cart.getItems()        [{ product, qty, lineTotal }]
//   Cart.count()           total number of items
//   Cart.total()           total price as a number (use formatPrice() to display)
// Whenever the cart changes, the page fires a "cart:updated" event.
const Cart = (() => {
  const KEY = "raayaCart";

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (error) { return []; }
  }
  function write(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
    document.dispatchEvent(new CustomEvent("cart:updated"));
  }
  function add(id, qty = 1) {
    const items = read();
    const existing = items.find(i => i.id === Number(id));
    if (existing) existing.qty += qty;
    else items.push({ id: Number(id), qty });
    write(items);
  }
  function setQty(id, qty) {
    let items = read();
    if (qty <= 0) items = items.filter(i => i.id !== Number(id));
    else items.forEach(i => { if (i.id === Number(id)) i.qty = qty; });
    write(items);
  }
  function remove(id) { setQty(id, 0); }
  function clear() { write([]); }
  function getItems() {
    return read()
      .map(i => {
        const product = getProduct(i.id);
        return product ? { product, qty: i.qty, lineTotal: product.price * i.qty } : null;
      })
      .filter(Boolean);
  }
  function count() { return getItems().reduce((sum, i) => sum + i.qty, 0); }
  function total() { return getItems().reduce((sum, i) => sum + i.lineTotal, 0); }

  return { add, setQty, remove, clear, getItems, count, total };
})();
