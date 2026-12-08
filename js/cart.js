const CART_KEY = "joyntus-cart";
const WALLET_KEY = "joyntus-wallet";
const DELIVERY_FEE = 40;
const PRODUCTS = {
  bottle: { name: "One bottle", unit: 400 }
};
const REDEEMS = [
  { kind: "ship", points: 1000, label: "Free delivery", amount: DELIVERY_FEE },
  { kind: "off", points: 2000, label: "10% off", percent: 10 },
  { kind: "off", points: 4000, label: "20% off", percent: 20 }
];

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(CART_KEY));
    if (data && Array.isArray(data.items)) {
      data.items = data.items.filter(item => PRODUCTS[item.id]);
      return data;
    }
  } catch (error) {}
  return { items: [], couponId: "" };
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  paintCartCount();
}

function loadWallet() {
  try {
    const data = JSON.parse(localStorage.getItem(WALLET_KEY));
    if (data && Array.isArray(data.coupons)) return data;
  } catch (error) {}
  return { points: 0, coupons: [], orders: 0 };
}

function saveWallet(wallet) {
  localStorage.setItem(WALLET_KEY, JSON.stringify(wallet));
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

function addToCart(id, qty) {
  const cart = loadCart();
  const item = cart.items.find(row => row.id === id);
  if (item) item.qty += qty;
  else cart.items.push({ id, qty });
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
}

function cartSubtotal(cart) {
  return cart.items.reduce((sum, item) => sum + PRODUCTS[item.id].unit * item.qty, 0);
}

function selectedCoupon(cart, wallet) {
  return wallet.coupons.find(coupon => coupon.id === cart.couponId) || null;
}

function cartTotals(cart, wallet) {
  const subtotal = cartSubtotal(cart);
  const coupon = selectedCoupon(cart, wallet);
  const first = wallet.orders === 0;
  const delivery = first || (coupon && coupon.kind === "ship") ? 0 : DELIVERY_FEE;
  const discount = coupon && coupon.kind === "off"
    ? (coupon.percent ? Math.round(subtotal * coupon.percent / 100) : coupon.amount || 0)
    : 0;
  const pay = Math.max(0, subtotal - discount + delivery);
  const rate = first ? 2 : 1;
  return { subtotal, delivery, discount, pay, points: subtotal * rate, first, coupon };
}

function redeemCoupon(index) {
  const offer = REDEEMS[index];
  const wallet = loadWallet();
  if (!offer || wallet.points < offer.points) return false;
  wallet.points -= offer.points;
  wallet.coupons.push({
    id: "c" + Date.now(),
    kind: offer.kind,
    label: offer.label,
    amount: offer.amount || 0,
    percent: offer.percent || 0
  });
  saveWallet(wallet);
  return true;
}

function chooseCoupon(id) {
  const cart = loadCart();
  cart.couponId = id || "";
  saveCart(cart);
}

function completeOrder() {
  const cart = loadCart();
  const wallet = loadWallet();
  const totals = cartTotals(cart, wallet);
  wallet.points += totals.points;
  wallet.orders += 1;
  if (cart.couponId) wallet.coupons = wallet.coupons.filter(coupon => coupon.id !== cart.couponId);
  saveWallet(wallet);
  saveCart({ items: [], couponId: "" });
  return totals;
}

paintCartCount();
