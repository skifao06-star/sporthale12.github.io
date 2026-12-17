document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('catalogGrid');
  const countLabel = document.getElementById('catalogCount');
  const categorySelect = document.getElementById('filterCategory');
  const brandSelect = document.getElementById('filterBrand');
  const maxPriceInput = document.getElementById('filterMaxPrice');
  const maxPriceLabel = document.getElementById('maxPriceValue');
  const searchInput = document.getElementById('catalogSearch');
  const sortSelect = document.getElementById('sortSelect');
  const resetBtn = document.getElementById('resetFiltersBtn');

  if (!grid) return;

  const brands = [...new Set(PRODUCTS.map(p => p.brand))].sort();
  CATEGORIES.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    categorySelect.appendChild(opt);
  });
  brands.forEach(b => {
    const opt = document.createElement('option');
    opt.value = b;
    opt.textContent = b;
    brandSelect.appendChild(opt);
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get('category')) categorySelect.value = params.get('category');
  if (params.get('search')) searchInput.value = params.get('search');
  if (params.get('sale') === '1') sortSelect.value = 'sale';

  function renderFiltered() {
    const cat = categorySelect.value;
    const brand = brandSelect.value;
    const maxPrice = Number(maxPriceInput.value);
    const query = searchInput.value.trim().toLowerCase();
    const sortBy = sortSelect.value;

    maxPriceLabel.textContent = formatPrice(maxPrice);

    let list = PRODUCTS.filter(item => {
      const matchCat = cat === 'all' || item.category === cat;
      const matchBrand = brand === 'all' || item.brand === brand;
      const matchPrice = item.price <= maxPrice;
      const matchQuery = !query || item.name.toLowerCase().includes(query) || item.brand.toLowerCase().includes(query);
      return matchCat && matchBrand && matchPrice && matchQuery;
    });

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'sale') list.sort((a, b) => Number(b.isSale) - Number(a.isSale) || b.popularity - a.popularity);
    else list.sort((a, b) => b.popularity - a.popularity);

    countLabel.textContent = `Знайдено товарів: ${list.length}`;

    if (!list.length) {
      grid.innerHTML = `<div class="panel-card" style="grid-column: 1 / -1;">За заданими параметрами товарів не знайдено. Спробуйте змінити фільтри.</div>`;
      return;
    }

    grid.innerHTML = list.map(renderProductCard).join('');
    initScrollReveal();
  }

  [categorySelect, brandSelect, maxPriceInput, searchInput, sortSelect].forEach(el => {
    el.addEventListener('input', renderFiltered);
    el.addEventListener('change', renderFiltered);
  });

  resetBtn.addEventListener('click', () => {
    categorySelect.value = 'all';
    brandSelect.value = 'all';
    maxPriceInput.value = maxPriceInput.max;
    searchInput.value = '';
    sortSelect.value = 'popular';
    renderFiltered();
  });

  renderFiltered();
});
