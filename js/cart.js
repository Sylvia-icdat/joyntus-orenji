const CART_KEY = "joyntus-cart";
const MEMBER_RATE = 0.15;
const PRODUCTS = {
  bottle: { name: "One bottle", unit: 400 },
  family: { name: "Family pack", unit: 800 }
};

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(CART_KEY));
    if (data && Array.isArray(data.items)) return data;
  } catch (error) {}
  return { items: [], membership: "none", code: "" };
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  paintCartCount();
}

function money(amount) {
  return "HK$" + amount;
}

function cartCount(cart) {
  return cart.items.reduce((sum, item) => sum + item.qty, 0);
}

function paintCartCount() {
  const link = document.querySelector("#cart-link");
  if (!link) return;
  const count = cartCount(loadCart());
  link.textContent = count ? "Cart (" + count + ")" : "Cart";
}

function addToCart(id, qty, membership, code) {
  const cart = loadCart();
  const item = cart.items.find(row => row.id === id);
  if (item) item.qty += qty;
  else cart.items.push({ id, qty });
  cart.membership = membership;
  cart.code = code || "";
  saveCart(cart);
}

function setCartQty(id, qty) {
  const cart = loadCart();
  if (qty < 1) cart.items = cart.items.filter(row => row.id !== id);
  else {
    const item = cart.items.find(row => row.id === id);
    if (item) item.qty = qty;
  }
  saveCart(cart);
  return cart;
}

function cartTotals(cart) {
  const subtotal = cart.items.reduce((sum, item) => sum + PRODUCTS[item.id].unit * item.qty, 0);
  const member = cart.membership === "code" || cart.membership === "new";
  const saved = member ? Math.round(subtotal * MEMBER_RATE) : 0;
  return { subtotal, saved, pay: subtotal - saved };
}

paintCartCount();
