const FAV_KEY = 'sportzone_favorites_v1';

function getFavorites() {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFavorites(ids) {
  localStorage.setItem(FAV_KEY, JSON.stringify(ids));
  updateHeaderBadges();
}

function isFavorite(productId) {
  return getFavorites().includes(productId);
}

function toggleFavorite(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return false;

  const favs = getFavorites();
  const idx = favs.indexOf(productId);
  let added = false;

  if (idx === -1) {
    favs.push(productId);
    added = true;
    showToast(`Збережено в обране: ${product.name}`);
  } else {
    favs.splice(idx, 1);
    showToast(`Прибрано з обраного: ${product.name}`);
  }

  saveFavorites(favs);
  return added;
}
