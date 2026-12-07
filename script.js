// RAAYA BOUTIQUE — update these two details with your own links.
const STORE = {
  whatsappNumber: "947XXXXXXXX", // Sri Lanka: 94 followed by your number, without + or spaces
  instagramUrl: "https://www.instagram.com/" // Paste your Instagram profile link
};

const products = [
  { name: "Rosie satin scrunchie", category: "Scrunchies", price: "Price on request", tag: "A little favourite", image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=700&q=85" },
  { name: "Everyday canvas tote", category: "Tote Bags", price: "Price on request", tag: "Everyday essential", image: "https://images.unsplash.com/photo-1590876881525-6c9e9f7d5f6e?auto=format&fit=crop&w=700&q=85" },
  { name: "The Sunday art print", category: "Wall Art", price: "Price on request", tag: "For your walls", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=700&q=85" },
  { name: "Blush bow scrunchie", category: "Scrunchies", price: "Price on request", tag: "Made with love", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=85" },
  { name: "Market day tote", category: "Tote Bags", price: "Price on request", tag: "Take me along", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=85" },
  { name: "Soft days wall print", category: "Wall Art", price: "Price on request", tag: "A happy little detail", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=700&q=85" },
  { name: "Petal pink scrunchie", category: "Scrunchies", price: "Price on request", tag: "Sweet & simple", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85" },
  { name: "Little things tote", category: "Tote Bags", price: "Price on request", tag: "Your new favourite", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=700&q=85" }
];

let activeFilter = "All";
let bag = [];
const grid = document.getElementById("productGrid");
const search = document.getElementById("productSearch");
const toast = document.getElementById("toast");

function renderProducts() {
  const term = search.value.trim().toLowerCase();
  const visible = products.filter(p =>
    (activeFilter === "All" || p.category === activeFilter) &&
    (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term))
  );
  grid.innerHTML = visible.length ? visible.map(p => {
    const index = products.indexOf(p);
    return `<article class="product-card">
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-tag">${p.tag}</span>
        <button class="add-button" data-add="${index}" aria-label="Add ${p.name} to your bag">+</button>
      </div>
      <div class="product-info"><div><h3>${p.name}</h3><p>${p.category}</p></div><span class="product-price">${p.price}</span></div>
    </article>`;
  }).join("") : `<div class="empty-state">No little lovelies found. Try another search ♡</div>`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b === button));
    renderProducts();
  });
});
document.querySelectorAll("[data-filter-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeFilter = link.dataset.filterLink;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === activeFilter));
    renderProducts();
  });
});
search.addEventListener("input", renderProducts);
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products[Number(button.dataset.add)];
  bag.push(product);
  document.getElementById("bagCount").textContent = bag.length;
  showToast(`${product.name} added to your bag ♡`);
});
document.querySelector(".bag-link").addEventListener("click", event => {
  event.preventDefault();
  if (!bag.length) return showToast("Your bag is waiting for something lovely ♡");
  const lines = bag.map(p => `• ${p.name} — ${p.price}`).join("\n");
  const message = `Hello Raaya Boutique! I'd love to enquire about:\n${lines}`;
  const number = STORE.whatsappNumber;
  if (number.includes("X")) return showToast("Please add your WhatsApp number in script.js first.");
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank");
});

document.getElementById("instagramLink").href = STORE.instagramUrl;
const wa = document.getElementById("whatsappLink");
if (!STORE.whatsappNumber.includes("X")) {
  wa.href = `https://wa.me/${STORE.whatsappNumber}`;
} else {
  wa.addEventListener("click", event => {
    event.preventDefault();
    showToast("Add your WhatsApp number in script.js to activate this link.");
  });
}
document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
renderProducts();
