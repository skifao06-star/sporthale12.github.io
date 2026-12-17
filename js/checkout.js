document.addEventListener('DOMContentLoaded', () => {
  const summaryEl = document.getElementById('orderSummary');
  const form = document.getElementById('checkoutForm');
  const resultBox = document.getElementById('orderResult');
  if (!summaryEl || !form) return;

  const cart = getCart();
  const totals = getCartTotals();

  if (!cart.length) {
    summaryEl.innerHTML = `<p>Ваш кошик порожній. <a href="catalog.html" style="text-decoration:underline;font-weight:700;">Перейти до каталогу</a></p>`;
  } else {
    summaryEl.innerHTML = `
      <ul style="list-style:none; padding:0; margin:0 0 14px; display:grid; gap:8px;">
        ${cart.map(i => `<li style="display:flex;justify-content:space-between;"><span>${i.name} (${i.size}) × ${i.qty}</span><strong>${formatPrice(i.price * i.qty)}</strong></li>`).join('')}
      </ul>
      <div style="border-top:1px solid var(--border-subtle); padding-top:12px; display:grid; gap:6px;">
        <div style="display:flex;justify-content:space-between;"><span>Сума товарів:</span><span>${formatPrice(totals.subtotal)}</span></div>
        <div style="display:flex;justify-content:space-between;"><span>Знижка:</span><span>-${formatPrice(totals.discountAmount)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:1.15rem;font-weight:800;"><span>До сплати:</span><span>${formatPrice(totals.total)}</span></div>
      </div>
    `;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!getCart().length) {
      showToast('Додайте хоча б один товар перед оформленням');
      return;
    }
    const name = form.fullName.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const address = form.address.value.trim();

    if (name.length < 3 || phone.length < 7 || !email.includes('@') || address.length < 5) {
      showToast('Перевірте правильність заповнення полів');
      return;
    }

    const orderId = `SZ-${Math.floor(100000 + Math.random() * 900000)}`;
    clearCart();
    form.reset();
    summaryEl.innerHTML = `<p>Кошик очищено після оформлення замовлення.</p>`;
    resultBox.innerHTML = `
      <div class="panel-card" style="border-color: var(--ink-dark); background: #F4FDE3;">
        <h3 style="margin:0 0 6px;">Демонстраційне замовлення № ${orderId} оформлено!</h3>
        <p style="margin:0;">Дякуємо, ${name}. Реальна оплата не проводилася — це демонстраційний сценарій SPORTZONE.</p>
      </div>
    `;
    showToast(`Замовлення ${orderId} створено`);
  });
});
