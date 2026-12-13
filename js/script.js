/* =========================================================
   MARY-BAKERY — script.js
   You only need to edit PART 1 (settings and products).
   ========================================================= */

/* ---------- PART 1: EDIT THESE ---------- */

// Your Instagram profile link
const instagramUrl = "https://www.instagram.com/mary_.bakery_/";

// Currency sign shown after every price (for example "֏", "$", "€")
const currency = "֏";

/*
  PRODUCTS
  id          must be different for every product (no spaces)
  category    the filter buttons are built from these names
  price       number only, no sign and no spaces (18000, not "18 000")
  image       path to your photo inside the images folder
  badge       optional small label, use "" for none
*/
const products = [
  {
    id: "chocolate-cake",
    name: "Velvet Chocolate Cake",
    category: "Cakes",
    description: "Deep cocoa sponge layered with silky dark chocolate cream.",
    price: 18000,
    image: "images/chocolate.jpg",
    badge: "Signature"
  },
  {
    id: "cherry-cake",
    name: "Dark Cherry Cake",
    category: "Cakes",
    description: "Chocolate layers, cherry compote and light vanilla cream.",
    price: 19000,
    image: "images/cherry.jpg",
    badge: ""
  },
  {
    id: "vanilla-cake",
    name: "Vanilla Cloud Cake",
    category: "Cakes",
    description: "Airy vanilla sponge with soft mascarpone frosting.",
    price: 16000,
    image: "images/vanilla.jpg",
    badge: ""
  },
  {
    id: "mochi-box",
    name: "Mochi Selection Box",
    category: "Mochi",
    description: "Six soft mochi in assorted flavours, ready for gifting.",
    price: 5400,
    image: "images/mochi.jpg",
    badge: "Gift"
  },
  {
    id: "strawberry-mochi",
    name: "Strawberry Mochi",
    category: "Mochi",
    description: "Tender rice dough around cream and fresh strawberry.",
    price: 1100,
    image: "images/strawberry.jpg",
    badge: ""
  },
  {
    id: "matcha-mochi",
    name: "Matcha Mochi",
    category: "Mochi",
    description: "Delicate green tea cream in a pillowy mochi shell.",
    price: 1000,
    image: "images/matcha.jpg",
    badge: "New"
  },
  {
    id: "raspberry-tart",
    name: "Raspberry Tart",
    category: "Desserts",
    description: "Buttery pastry, vanilla custard and bright raspberries.",
    price: 2400,
    image: "images/raspberry.jpg",
    badge: ""
  },
  {
    id: "caramel-dessert",
    name: "Salted Caramel Cup",
    category: "Desserts",
    description: "Layers of cream, biscuit crumb and salted caramel.",
    price: 2200,
    image: "images/caramel.jpg",
    badge: ""
  }
];

/* ---------- PART 2: WEBSITE LOGIC (no need to edit) ---------- */

const STORAGE_KEY = "mary-bakery-cart";
const MAX_QTY = 99;

const $ = (selector) => document.querySelector(selector);

// Makes text safe to place inside HTML
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const formatPrice = (value) => `${Number(value).toLocaleString("en-US")} ${currency}`;
const findProduct = (id) => products.find((product) => product.id === id);

/* --- Drawings shown when a photo is missing --- */
const artwork = {
  Cakes: '<svg viewBox="0 0 100 100"><path d="M18 82h64M24 82V52h52v30M24 62c6 7 11 7 17 0 6 7 12 7 18 0 6 7 11 7 17 0M36 52V38M50 52V34M64 52V38M50 30c-4-4-2-8 0-12 2 4 4 8 0 12Z"/></svg>',
  Mochi: '<svg viewBox="0 0 100 100"><path d="M14 74c0-20 12-30 26-30s26 10 26 30c-10 7-42 7-52 0ZM54 50c4-8 11-12 18-12 12 0 20 10 20 28-6 5-18 7-28 5"/><path d="M26 58c3-4 7-6 11-7"/></svg>',
  Desserts: '<svg viewBox="0 0 100 100"><path d="M26 42h48l-8 40H34l-8-40ZM24 42c0-10 10-12 14-10 1-10 23-10 24 0 5-2 14 0 14 10M50 24v-8M31 60h38"/></svg>'
};

/* --- Image fallback: a missing photo is removed so the drawing shows --- */
function setupImageFallbacks(root) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    const remove = () => img.remove();
    if (img.complete && img.naturalWidth === 0) remove();
    else img.addEventListener("error", remove, { once: true });
  });
}

/* --- Cart data (only id and quantity are saved) --- */
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) =>
      item && findProduct(item.id) && Number.isInteger(item.qty) && item.qty > 0);
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    // Storage can be blocked (private mode). The cart still works until refresh.
  }
}

let cart = loadCart();

const cartTotal = () =>
  cart.reduce((sum, item) => sum + findProduct(item.id).price * item.qty, 0);

/* --- Menu and filters --- */
function renderFilters() {
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  $("#filters").innerHTML = categories.map((category, index) => `
    <button type="button" class="filter" data-category="${escapeHtml(category)}"
      aria-pressed="${index === 0}">${escapeHtml(category)}</button>`).join("");
}

function renderProducts(category = "All") {
  const grid = $("#productGrid");
  const list = category === "All" ? products : products.filter((p) => p.category === category);

  grid.innerHTML = list.map((product, index) => `
    <article class="card" style="animation-delay:${index * 70}ms">
      <div class="card-media media">
        <div class="fallback" aria-hidden="true">
          ${artwork[product.category] || artwork.Desserts}
          <span>${escapeHtml(product.name)}</span>
        </div>
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" data-fallback>
        ${product.badge ? `<span class="badge">${escapeHtml(product.badge)}</span>` : ""}
      </div>
      <div class="card-body">
        <p class="card-category">${escapeHtml(product.category)}</p>
        <div class="card-title">
          <h3>${escapeHtml(product.name)}</h3>
          <span class="price">${formatPrice(product.price)}</span>
        </div>
        <p class="card-description">${escapeHtml(product.description)}</p>
        <button type="button" class="button button-outline button-full"
          data-add="${escapeHtml(product.id)}"
          aria-label="Add ${escapeHtml(product.name)} to cart">Add to Cart</button>
      </div>
    </article>`).join("");

  setupImageFallbacks(grid);
}

/* --- Cart drawer content --- */
function renderCart() {
  const list = $("#cartItems");

  list.innerHTML = cart.map(({ id, qty }) => {
    const p = findProduct(id);
    const name = escapeHtml(p.name);
    return `
      <li class="cart-item">
        <div class="thumb media">
          <div class="fallback" aria-hidden="true">${artwork[p.category] || artwork.Desserts}</div>
          <img src="${escapeHtml(p.image)}" alt="" data-fallback>
        </div>
        <div class="item-info">
          <h3>${name}</h3>
          <p>${formatPrice(p.price)} each</p>
          <div class="qty">
            <button type="button" data-action="decrease" data-id="${escapeHtml(id)}" aria-label="Decrease ${name}">−</button>
            <span>${qty}</span>
            <button type="button" data-action="increase" data-id="${escapeHtml(id)}" aria-label="Increase ${name}">+</button>
          </div>
        </div>
        <div class="item-side">
          <strong>${formatPrice(p.price * qty)}</strong>
          <button type="button" class="remove" data-action="remove" data-id="${escapeHtml(id)}" aria-label="Remove ${name}">Remove</button>
        </div>
      </li>`;
  }).join("");

  setupImageFallbacks(list);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  $("#cartCount").textContent = count;
  $("#cartButton").setAttribute("aria-label", `Open cart, ${count} items`);
  $("#subtotal").textContent = formatPrice(cartTotal());
  $("#total").textContent = formatPrice(cartTotal());
  $("#cartEmpty").hidden = count > 0;
  list.hidden = count === 0;
  $("#cartFoot").hidden = count === 0;
}

function changeCart(id, action) {
  let item = cart.find((entry) => entry.id === id);

  if (action === "add" || action === "increase") {
    if (!item) cart.push({ id, qty: 1 });
    else item.qty = Math.min(item.qty + 1, MAX_QTY);
  } else if (action === "decrease" && item) {
    item.qty -= 1;
  } else if (action === "remove" && item) {
    item.qty = 0;
  }

  cart = cart.filter((entry) => entry.qty > 0);
  saveCart();
  renderCart();
}

/* --- Opening and closing panels --- */
let lastFocus = null;

// While a panel is open, the page behind it cannot be clicked or tabbed into
function setPageInert(value) {
  ["#header", "main", ".footer"].forEach((s) => { $(s).inert = value; });
  document.body.classList.toggle("locked", value);
}

function openCart() {
  closeNav();
  lastFocus = document.activeElement;
  $("#cart").inert = false;
  $("#cart").classList.add("open");
  $("#overlay").classList.add("open");
  setPageInert(true);
  $("#cartClose").focus();
}

function closeCart() {
  if (!$("#cart").classList.contains("open")) return;
  $("#cart").classList.remove("open");
  $("#cart").inert = true;
  $("#overlay").classList.remove("open");
  setPageInert(false);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

function closeNav() {
  $("#nav").classList.remove("open");
  $("#header").classList.remove("nav-open");
  $("#burger").setAttribute("aria-expanded", "false");
  $("#burger").setAttribute("aria-label", "Open menu");
  document.body.classList.remove("nav-locked");
}

function toggleNav() {
  const open = !$("#nav").classList.contains("open");
  if (!open) return closeNav();
  $("#nav").classList.add("open");
  $("#header").classList.add("nav-open");
  $("#burger").setAttribute("aria-expanded", "true");
  $("#burger").setAttribute("aria-label", "Close menu");
  document.body.classList.add("nav-locked");
}

/* --- Instagram checkout --- */
function buildOrderText() {
  const lines = cart.map(({ id, qty }, index) => {
    const p = findProduct(id);
    return `${index + 1}. ${p.name}\n   ${qty} × ${formatPrice(p.price)} = ${formatPrice(p.price * qty)}`;
  });
  return `Hello MARY-BAKERY! I would like to order:\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(cartTotal())}`;
}

// Copies with a hidden text box. It works instantly, inside the click itself
function copyWithSelection(text) {
  const previous = document.activeElement;
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.appendChild(area);
  area.focus({ preventScroll: true });
  area.select();
  area.setSelectionRange(0, text.length);
  let success = false;
  try { success = document.execCommand("copy"); } catch (error) { success = false; }
  area.remove();
  if (previous) previous.focus({ preventScroll: true });
  return success;
}

// Try the instant method first (before Instagram takes the focus), then the modern one
function copyText(text) {
  if (copyWithSelection(text)) return Promise.resolve(true);
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text).then(() => true, () => false);
  }
  return Promise.resolve(false);
}

function showCopyResult(success) {
  $("#modalStatus").textContent = success
    ? "Your order is copied. Paste it into Instagram Direct."
    : "Automatic copy did not work. Press and hold the order below, select all and copy it.";
  $("#modalStatus").classList.toggle("error", !success);
}

function checkout() {
  if (!cart.length) return;
  const text = buildOrderText();
  $("#orderText").value = text;

  // Both calls happen directly inside the click, so the browser allows them
  const copying = copyText(text);
  window.open(instagramUrl, "_blank", "noopener,noreferrer");

  closeCart();
  lastFocus = $("#cartButton");
  setPageInert(true);
  $("#modalStatus").textContent = "Copying your order…";
  $("#orderModal").hidden = false;
  $("#modalClose").focus();
  copying.then(showCopyResult);
}

function closeModal() {
  if ($("#orderModal").hidden) return;
  $("#orderModal").hidden = true;
  setPageInert(false);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

/* --- Small message at the bottom of the screen --- */
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* --- Gentle fade-in while scrolling --- */
function setupReveal() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("waiting");
    observer.observe(element);
  });
}

/* --- Start --- */
function init() {
  renderFilters();
  renderProducts();
  renderCart();
  setupImageFallbacks(document);
  setupReveal();

  $("#year").textContent = new Date().getFullYear();
  document.querySelectorAll(".instagram-link").forEach((link) => { link.href = instagramUrl; });

  $("#filters").addEventListener("click", (event) => {
    const button = event.target.closest(".filter");
    if (!button) return;
    document.querySelectorAll(".filter").forEach((f) =>
      f.setAttribute("aria-pressed", String(f === button)));
    renderProducts(button.dataset.category);
  });

  $("#productGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (!button) return;
    changeCart(button.dataset.add, "add");
    showToast(`${findProduct(button.dataset.add).name} added to your cart`);
  });

  $("#cartItems").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const { id, action } = button.dataset;
    changeCart(id, action);
    // Keep keyboard focus inside the cart after the list is redrawn
    const again = [...document.querySelectorAll("#cartItems [data-action]")]
      .find((b) => b.dataset.id === id && b.dataset.action === action);
    (again || $("#cartClose")).focus();
  });

  $("#cartButton").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  $("#browseButton").addEventListener("click", () => {
    closeCart();
    $("#menu").scrollIntoView();
  });

  $("#checkoutButton").addEventListener("click", checkout);
  $("#copyAgain").addEventListener("click", () => {
    copyText($("#orderText").value).then((success) => {
      showCopyResult(success);
      if (success) showToast("Order copied");
    });
  });
  $("#modalClose").addEventListener("click", closeModal);
  $("#orderModal").addEventListener("click", (event) => {
    if (event.target === $("#orderModal")) closeModal();
  });

  $("#burger").addEventListener("click", toggleNav);
  $("#nav").addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeModal();
    closeCart();
    closeNav();
  });

  const onScroll = () => $("#header").classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  window.matchMedia("(min-width: 821px)").addEventListener("change", closeNav);

  // Keep the cart the same if the site is open in two tabs
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) { cart = loadCart(); renderCart(); }
  });
}

init();
