document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('contactStatus');
  if (!form || !statusEl) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.cName.value.trim();
    const email = form.cEmail.value.trim();
    const msg = form.cMessage.value.trim();

    if (name.length < 2 || !email.includes('@') || msg.length < 8) {
      showToast('Заповніть усі поля коректно (повідомлення від 8 символів)');
      return;
    }

    form.reset();
    statusEl.innerHTML = `<div class="panel-card" style="margin-top:16px; border-color: var(--ink-dark); background:#F4FDE3;">Повідомлення надіслано (демо-режим). Ми зв’яжемося з вами найближчим часом.</div>`;
    showToast('Повідомлення успішно надіслано');
  });
});
