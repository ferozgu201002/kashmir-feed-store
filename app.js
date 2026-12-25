const SHOP_WHATSAPP_NUMBER = "919858829155";
const ADMIN_PIN = "1234";
const CART_KEY = "kashmir_feed_cart_v1";
const PRODUCTS_KEY = "kashmir_feed_products_v1";

const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS-PhknuNFwEvV2D9EpkzAAFTZpc95PblLLU7V763wfZWbWz2Amex03misKJJoMylKyIQHENCH4sWZ-/pub?gid=1808085016&single=true&output=csv";

const DEFAULT_PRODUCTS = [
  { id: 1, name: "Khushk Gaas (Dry Grass / Hay)", local: "Khushk Gaas / Gaas", category: "Local Fodder", price: 320, stock: 50, unit: "Per Bale", desc: "Sun-dried meadow grass and hay bales ideal for winter feeding." },
  { id: 2, name: "Paddy Straw (Rice Straw)", local: "Paal / Dhaani Paal", category: "Local Fodder", price: 220, stock: 80, unit: "Per Bundle", desc: "Clean, dry rice straw used as daily roughage across Kashmiri dairies." },
  { id: 3, name: "Wheat Straw", local: "Kanak Toori / Toori", category: "Local Fodder", price: 480, stock: 40, unit: "Per Sack", desc: "Finely chopped dry wheat straw for balanced rumen digestion." },
  { id: 4, name: "Dried Maize Stalks", local: "Makai Gaas / Makai Karbi", category: "Local Fodder", price: 260, stock: 60, unit: "Per Bundle", desc: "Energy-rich dried corn stalks suitable for cattle and buffaloes." },
  { id: 5, name: "Maize Silage", local: "Packed Green Fodder", category: "Local Fodder", price: 450, stock: 45, unit: "Per 40kg Bag", desc: "Preserved, nutrient-dense green fodder for steady milk yield year-round." },
  { id: 6, name: "Wheat Bran", local: "Mota Chokar / Bareek Chokar", category: "Bran, Grains & Khal", price: 1050, stock: 35, unit: "50kg Bag", desc: "High-fiber wheat bran for digestion and healthy cattle feed mixing." },
  { id: 7, name: "Mustard Oil Cake", local: "Til-e-Khal / Sarson Khal", category: "Bran, Grains & Khal", price: 1450, stock: 30, unit: "50kg Bag", desc: "Traditional protein-rich oil cake for coat health and milk production." },
  { id: 8, name: "Cottonseed Oil Cake", local: "Binola Khal", category: "Bran, Grains & Khal", price: 1650, stock: 25, unit: "50kg Bag", desc: "Popular concentrate for increasing milk fat percentage." },
  { id: 9, name: "Pulse Husk (Churi)", local: "Moong Churi / Chana Churi", category: "Bran, Grains & Khal", price: 1300, stock: 25, unit: "50kg Bag", desc: "Easily digestible protein and energy supplement for milking cows." },
  { id: 10, name: "Crushed Maize", local: "Makai Dana / Makai Dalia", category: "Bran, Grains & Khal", price: 1200, stock: 30, unit: "50kg Bag", desc: "Coarse ground yellow corn for quick energy and weight gain." },
  { id: 11, name: "Mustard Seed Residue", local: "Sarson / Til-e-Beol", category: "Bran, Grains & Khal", price: 1150, stock: 20, unit: "50kg Bag", desc: "Rich oilseed residue for winter energy and warmth." },
  { id: 12, name: "Jaggery / Molasses", local: "Gur / Kakvi", category: "Bran, Grains & Khal", price: 90, stock: 100, unit: "Per Kg", desc: "Instant energy booster, especially beneficial during cold winter months." },
  { id: 13, name: "Rock Salt / Salt Licks", local: "Namak / Kala Namak", category: "Bran, Grains & Khal", price: 65, stock: 100, unit: "Per Kg", desc: "Essential mineral salt to improve appetite and water intake." },
  { id: 14, name: "Amul Cattle Feed", local: "Power Dan, Super Dan, Nutri Power, Calf Feed", category: "Packaged Brands", price: 1420, stock: 40, unit: "50kg Bag", desc: "Balanced pelleted feed range for high milk yield and calf growth." },
  { id: 15, name: "Dehkan Cattle Feed", local: "Dehkan 10000 / AEN Feed", category: "Packaged Brands", price: 1480, stock: 30, unit: "50kg Bag", desc: "High-protein balanced feed widely trusted by local dairy farms." },
  { id: 16, name: "Holstein Cattle Feed", local: "Xtra Milk Evergreen / Prime", category: "Packaged Brands", price: 1520, stock: 25, unit: "50kg Bag", desc: "Formulated for high-yielding cows to boost milk output." },
  { id: 17, name: "Godrej Cattle Feed", local: "Godrej Agrovet", category: "Packaged Brands", price: 1400, stock: 25, unit: "50kg Bag", desc: "Scientifically balanced pellets for overall dairy cattle nutrition." },
  { id: 18, name: "Sunjin / Suntec Feed", local: "Suntec ACE 8000", category: "Packaged Brands", price: 1460, stock: 20, unit: "50kg Bag", desc: "Premium pelleted feed for improved lactation and herd health." },
  { id: 19, name: "Tiwana Cattle Feed", local: "Tiwana Balanced Feed", category: "Packaged Brands", price: 1390, stock: 20, unit: "50kg Bag", desc: "Quality dairy ration for consistent milk fat and SNF." },
  { id: 20, name: "Shalimar Cattle Feed", local: "Shalimar", category: "Packaged Brands", price: 1320, stock: 30, unit: "50kg Bag", desc: "Popular regional feed brand for daily dairy maintenance." },
  { id: 21, name: "Chinar Feeds", local: "Chinar", category: "Packaged Brands", price: 1290, stock: 35, unit: "50kg Bag", desc: "Locally trusted cattle feed formulated for Kashmiri climate." },
  { id: 22, name: "Jhelum Feeds", local: "Jhelum", category: "Packaged Brands", price: 1280, stock: 30, unit: "50kg Bag", desc: "Balanced mash and pellet feed for cows and calves." },
  { id: 23, name: "KPC Feeds", local: "KPC", category: "Packaged Brands", price: 1300, stock: 25, unit: "50kg Bag", desc: "Quality feed supporting steady milk yield." },
  { id: 24, name: "JK Gold", local: "JK Gold", category: "Packaged Brands", price: 1350, stock: 25, unit: "50kg Bag", desc: "Nutrient-rich cattle feed available across Kashmir markets." },
  { id: 25, name: "Cargill", local: "Cargill Cattle Feed", category: "Packaged Brands", price: 1550, stock: 20, unit: "50kg Bag", desc: "Advanced dairy nutrition for commercial farms." },
  { id: 26, name: "Sardar", local: "Sardar Calf Starter", category: "Packaged Brands", price: 950, stock: 25, unit: "25kg Bag", desc: "Specialized nutrition for healthy calf growth." },
  { id: 27, name: "Doru Feeds", local: "Doru", category: "Packaged Brands", price: 1250, stock: 30, unit: "50kg Bag", desc: "Trusted local animal feed stocked across South Kashmir." },
  { id: 28, name: "Almeezan Feeds", local: "Almeezan", category: "Packaged Brands", price: 1270, stock: 25, unit: "50kg Bag", desc: "Balanced daily cattle feed for local dairy owners." },
  { id: 29, name: "Farooqi Animal Feeds", local: "Farooqi", category: "Packaged Brands", price: 1260, stock: 25, unit: "50kg Bag", desc: "Quality cattle ration made for Kashmiri herds." }
];

function getProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
    if (Array.isArray(saved) && saved.length > 0) return saved;
  } catch (e) {}
  return DEFAULT_PRODUCTS;
}

function saveProducts(list) {
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
  } catch (e) {}
}

function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (ch === '"' && inQuotes && next === '"') { cell += '"'; i++; }
    else if (ch === '"') { inQuotes = !inQuotes; }
    else if (ch === ',' && !inQuotes) { row.push(cell.trim()); cell = ""; }
    else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (cell || row.length) { row.push(cell.trim()); rows.push(row); row = []; cell = ""; }
    } else { cell += ch; }
  }
  if (cell || row.length) { row.push(cell.trim()); rows.push(row); }
  if (rows.length < 2) return [];
  const headers = rows.shift().map(h => h.toLowerCase().trim());
  return rows.map(r => {
    const obj = {};
    headers.forEach((h, idx) => obj[h] = (r[idx] || "").trim());
    return {
      id: Number(obj.id),
      name: obj.name,
      local: obj.local || "",
      category: obj.category || "Local Fodder",
      price: Number(obj.price) || 0,
      stock: obj.stock !== "" ? Number(obj.stock) : 10,
      unit: obj.unit || "",
      desc: obj.desc || ""
    };
  }).filter(p => p.id && p.name);
}

async function syncProductsFromSheet() {
  if (!SHEET_CSV_URL) return;
  try {
    const sep = SHEET_CSV_URL.includes("?") ? "&" : "?";
    const res = await fetch(SHEET_CSV_URL + sep + "t=" + Date.now());
    if (!res.ok) return;
    const csv = await res.text();
    const list = parseCSV(csv);
    if (list.length > 0) {
      saveProducts(list);
      if (typeof window.renderShop === "function") window.renderShop();
      if (typeof window.renderBestsellers === "function") window.renderBestsellers();
      if (typeof window.renderAdminTable === "function") window.renderAdminTable();
    }
  } catch (e) {
    console.warn("Sheet sync failed, using default/cached catalog:", e);
  }
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalQty;
}

function addToCart(productId) {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;
  if (product.stock !== undefined && product.stock <= 0) {
    alert(product.name + " is currently out of stock.");
    return;
  }
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    if (product.stock !== undefined && existing.qty >= product.stock) {
      alert("Only " + product.stock + " available in stock.");
      return;
    }
    existing.qty += 1;
    existing.price = product.price;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, unit: product.unit, qty: 1 });
  }
  saveCart(cart);
  alert(product.name + " added to your cart.");
}

function changeQty(productId, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  saveCart(cart);
  if (typeof window.renderCartPage === "function") window.renderCartPage();
}

function removeItem(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  if (typeof window.renderCartPage === "function") window.renderCartPage();
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  syncProductsFromSheet();
});
