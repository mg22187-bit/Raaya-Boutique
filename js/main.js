// SHARED SITE SCRIPT — Owner: Person A. Others: please don't edit.
// Builds the header and footer on every page, so they are written in ONE place only.
// Every page needs: <div id="site-header"></div> at the top of <body>, <div id="site-footer"></div>
// at the bottom, and these scripts in this order: data.js, cart.js, main.js, then the page's own script.

// STORE DETAILS — update these with the real business links.
const STORE = {
  name: "Raaya Boutique",
  whatsappNumber: "94714363457", // Sri Lanka: 94 followed by the number, without + or spaces
  instagramUrl: "https://www.instagram.com/_____rashmi_prashadi_/"
};

const NAV_LINKS = [
  { href: "index.html", label: "Home" },
  { href: "shop.html", label: "Shop" },
  { href: "about.html", label: "Our story" },
  { href: "about.html#contact", label: "Contact" }
];

function renderLayout() {
  const page = location.pathname.split("/").pop() || "index.html";
  const nav = NAV_LINKS.map(l => `<a href="${l.href}"${l.href === page ? ' class="active"' : ""}>${l.label}</a>`).join("");

  document.getElementById("site-header").innerHTML = `
    <div class="announcement">A little something lovely, made just for you <span>♡</span></div>
    <header class="site-header">
      <a class="wordmark" href="index.html" aria-label="${STORE.name} home">raaya<span> boutique</span><i>✳</i></a>
      <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false">☰</button>
      <nav class="main-nav" id="mainNav">${nav}</nav>
      <a class="bag-link" href="cart.html">Your bag <span id="bagCount">0</span></a>
    </header>`;

  document.getElementById("site-footer").innerHTML = `
    <footer class="footer">
      <a class="wordmark footer-logo" href="index.html">raaya<span> boutique</span><i>✳</i></a>
      <p>Little things, lovely moments. ♡</p>
      <span>© ${new Date().getFullYear()} ${STORE.name}</span>
    </footer>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function updateBagCount() {
  document.getElementById("bagCount").textContent = Cart.count();
}

function setupMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  const close = () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  };
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
}

// Instagram and WhatsApp links (only exist on pages that have them, e.g. about.html)
function setupSocialLinks() {
  const instagram = document.getElementById("instagramLink");
  if (instagram) instagram.href = STORE.instagramUrl;
  const whatsapp = document.getElementById("whatsappLink");
  if (!whatsapp) return;
  if (!STORE.whatsappNumber.includes("X")) {
    whatsapp.href = `https://wa.me/${STORE.whatsappNumber}`;
  } else {
    whatsapp.addEventListener("click", event => {
      event.preventDefault();
      showToast("Add the WhatsApp number in js/main.js to activate this link.");
    });
  }
}

renderLayout();
setupMenu();
setupSocialLinks();
updateBagCount();
document.addEventListener("cart:updated", updateBagCount);
