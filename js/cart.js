const CART_KEY = 'sportzone_cart_v1';
const PROMO_KEY = 'sportzone_promo_v1';

const PROMO_CODES = {
  SPORT10: 0.10,
  ZONE15: 0.15
};

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateHeaderBadges();
}

function addToCart(productId, qty = 1, size = null) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const chosenSize = size || (product.sizes && product.sizes[0]) || 'Стандарт';
  const cart = getCart();
  const existing = cart.find(item => item.id === productId && item.size === chosenSize);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: chosenSize,
      qty
    });
  }

  saveCart(cart);
  showToast(`Додано до кошика: ${product.name}`);
}

function updateCartQty(index, delta) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  if (!cart[index]) return;
  const removed = cart[index].name;
  cart.splice(index, 1);
  saveCart(cart);
  showToast(`Видалено з кошика: ${removed}`);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  localStorage.removeItem(PROMO_KEY);
  updateHeaderBadges();
}

function getCartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const promoCode = localStorage.getItem(PROMO_KEY) || '';
  const discountRate = PROMO_CODES[promoCode] || 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal - discountAmount);
  return { subtotal, promoCode, discountRate, discountAmount, total };
}

function applyPromoCode(code) {
  const normalized = (code || '').trim().toUpperCase();
  if (PROMO_CODES[normalized]) {
    localStorage.setItem(PROMO_KEY, normalized);
    showToast(`Промокод ${normalized} застосовано (-${Math.round(PROMO_CODES[normalized] * 100)}%)`);
    return true;
  }
  showToast('Невірний промокод. Спробуйте SPORT10 або ZONE15');
  return false;
}
