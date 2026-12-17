function formatPrice(value) {
  return `${Number(value).toLocaleString('uk-UA')} грн`;
}

function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 250);
  }, 2600);
}

function updateHeaderBadges() {
  const cartCount = getCart().reduce((sum, item) => sum + item.qty, 0);
  const favCount = getFavorites().length;

  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = cartCount;
  });
  document.querySelectorAll('[data-fav-count]').forEach(el => {
    el.textContent = favCount;
  });
}

function renderProductCard(product) {
  const favActive = isFavorite(product.id) ? 'active' : '';
  const oldPriceHtml = product.oldPrice
    ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>`
    : '';
  const saleBadgeHtml = product.isSale
    ? `<span class="badge-sale">Акція</span>`
    : '';

  return `
    <article class="product-card reveal">
      <div class="product-media">
        <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
        </a>
        ${saleBadgeHtml}
        <button type="button" class="fav-toggle ${favActive}" data-fav-btn="${product.id}" aria-label="Додати в обране">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${favActive ? '#111827' : 'none'}" stroke="#111827" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>★ ${product.rating.toFixed(1)}</span>
        </div>
        <a href="product.html?id=${encodeURIComponent(product.id)}">
          <h3 class="product-title">${product.name}</h3>
        </a>
        <div class="price-row">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${oldPriceHtml}
        </div>
        <button type="button" class="btn btn-accent btn-sm" data-add-cart="${product.id}">
          До кошика
        </button>
      </div>
    </article>
  `;
}

function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  targets.forEach(el => observer.observe(el));
}

function initGlobalListeners() {
  const burger = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  document.querySelectorAll('[data-global-search]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input');
      const q = (input ? input.value : '').trim();
      window.location.href = `catalog.html${q ? `?search=${encodeURIComponent(q)}` : ''}`;
    });
  });

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const val = (emailInput ? emailInput.value : '').trim();
      if (!val || !val.includes('@')) {
        showToast('Введіть коректний email');
        return;
      }
      showToast('Дякуємо! Ви підписалися на новини SPORTZONE');
      newsletterForm.reset();
    });
  }

  document.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.getAttribute('data-add-cart'), 1);
      return;
    }

    const favBtn = e.target.closest('[data-fav-btn]');
    if (favBtn) {
      const id = favBtn.getAttribute('data-fav-btn');
      const active = toggleFavorite(id);
      favBtn.classList.toggle('active', active);
      const svg = favBtn.querySelector('svg path');
      if (svg) svg.setAttribute('fill', active ? '#111827' : 'none');
      if (typeof window.onFavoritesChanged === 'function') {
        window.onFavoritesChanged();
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateHeaderBadges();
  initGlobalListeners();
  initScrollReveal();
});
