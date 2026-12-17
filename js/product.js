document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('productDetail');
  const relatedGrid = document.getElementById('relatedProducts');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || PRODUCTS[0].id;
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  document.title = `${product.name} — SPORTZONE`;

  const sizesHtml = (product.sizes || ['Стандарт'])
    .map((s, idx) => `<option value="${s}" ${idx === 0 ? 'selected' : ''}>${s}</option>`)
    .join('');

  const specsHtml = Object.entries(product.specs || {})
    .map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`)
    .join('');

  container.innerHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 32px; align-items: start;">
      <div class="panel-card" style="padding: 12px;">
        <img id="mainProductImg" src="${product.image}" alt="${product.name}" style="width:100%; border-radius: 12px; aspect-ratio: 4/3; object-fit: cover;" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
        <div style="display:flex; gap:10px; margin-top:12px;">
          <img src="${product.image}" alt="${product.name} — вид 1" style="width:72px; height:56px; object-fit:cover; border-radius:8px; cursor:pointer; border:2px solid var(--ink-dark);" onclick="document.getElementById('mainProductImg').src=this.src">
          <img src="${FALLBACK_IMAGE}" alt="${product.name} — вид 2" style="width:72px; height:56px; object-fit:cover; border-radius:8px; cursor:pointer; border:1px solid var(--border-subtle);" onclick="document.getElementById('mainProductImg').src=this.src">
        </div>
      </div>
      <div class="panel-card" style="display: grid; gap: 14px;">
        <div style="font-size:0.85rem; color:var(--ink-muted);">${product.category} • Бренд: <strong>${product.brand}</strong> • ★ ${product.rating.toFixed(1)}</div>
        <h1 style="margin:0; font-size:clamp(1.5rem, 3vw, 2.1rem);">${product.name}</h1>
        <div class="price-row">
          <span class="price-current" style="font-size:1.5rem;">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
          ${product.isSale ? `<span class="badge-sale" style="position:static;">Акційна ціна</span>` : ''}
        </div>
        <p style="margin:0; color:var(--ink-muted);">${product.description}</p>
        <div style="display:flex; flex-wrap:wrap; gap:14px; align-items:end;">
          <div>
            <label for="sizeSelect" style="display:block; font-size:0.82rem; font-weight:700; margin-bottom:4px;">Розмір / Варіант</label>
            <select id="sizeSelect" class="form-control" style="width:auto; min-width:130px;">${sizesHtml}</select>
          </div>
          <div>
            <label for="qtyInput" style="display:block; font-size:0.82rem; font-weight:700; margin-bottom:4px;">Кількість</label>
            <input id="qtyInput" type="number" min="1" max="20" value="1" class="form-control" style="width:90px;">
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:6px;">
          <button type="button" id="detailAddCart" class="btn btn-accent">Додати до кошика</button>
          <button type="button" id="detailAddFav" class="btn btn-outline">${isFavorite(product.id) ? 'В обраному' : 'Додати в обране'}</button>
        </div>
        <div style="padding-top:12px; border-top:1px solid var(--border-subtle); font-size:0.9rem;">
          <strong>Характеристики:</strong>
          <ul style="margin:8px 0 0; padding-left:18px;">${specsHtml}</ul>
        </div>
        <div style="background:var(--bg-main); padding:12px 14px; border-radius:10px; font-size:0.88rem;">
          <strong>Доставка:</strong> Відправка протягом 24 годин по Україні. Безкоштовна доставка від 2 500 грн.
        </div>
      </div>
    </div>
  `;

  document.getElementById('detailAddCart').addEventListener('click', () => {
    const qty = Math.max(1, parseInt(document.getElementById('qtyInput').value, 10) || 1);
    const size = document.getElementById('sizeSelect').value;
    addToCart(product.id, qty, size);
  });

  document.getElementById('detailAddFav').addEventListener('click', e => {
    const active = toggleFavorite(product.id);
    e.currentTarget.textContent = active ? 'В обраному' : 'Додати в обране';
  });

  if (relatedGrid) {
    const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = related.map(renderProductCard).join('');
    initScrollReveal();
  }
});
