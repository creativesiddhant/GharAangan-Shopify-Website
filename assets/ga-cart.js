/* GA: Lightweight vanilla AJAX Add-to-Cart & Variant Chip handler */
(function () {
  async function updateCartCounts() {
    try {
      const res = await fetch(window.Shopify.routes.root + 'cart.js', { headers: { Accept: 'application/json' } });
      if (!res.ok) return;
      const cart = await res.json();
      document.querySelectorAll('[data-ga-cart-count]').forEach(function (el) {
        el.textContent = cart.item_count;
      });
      const bubble = document.getElementById('cart-icon-bubble');
      if (bubble) bubble.setAttribute('aria-label', 'Cart, ' + cart.item_count + ' items');
    } catch (_) {}
  }

  async function refreshCartDrawer() {
    const drawer = document.querySelector('cart-drawer');
    if (!drawer) return;
    try {
      const res = await fetch(window.Shopify.routes.root + '?sections=cart-drawer');
      if (!res.ok) return;
      const data = await res.json();
      if (data['cart-drawer']) {
        const doc = new DOMParser().parseFromString(data['cart-drawer'], 'text/html');
        const next = doc.querySelector('cart-drawer');
        if (next) drawer.innerHTML = next.innerHTML;
        drawer.classList.remove('is-empty');
        if (typeof drawer.open === 'function') drawer.open();
      }
    } catch (_) {}
  }

  document.addEventListener('click', function (e) {
    const chip = e.target.closest('[data-ga-variant-chip]');
    if (chip) {
      const card = chip.closest('[data-ga-card]');
      if (!card) return;
      card.querySelectorAll('[data-ga-variant-chip]').forEach(function (c) { c.classList.remove('is-selected'); });
      chip.classList.add('is-selected');
      const now = card.querySelector('.ga-price__now');
      if (now) now.textContent = chip.dataset.price;
      let mrp = card.querySelector('.ga-price__mrp');
      if (chip.dataset.compare) {
        if (!mrp) {
          mrp = document.createElement('s');
          mrp.className = 'ga-price__mrp';
          card.querySelector('[data-ga-price]').appendChild(mrp);
        }
        mrp.textContent = chip.dataset.compare;
      } else if (mrp) {
        mrp.remove();
      }
      const btn = card.querySelector('.ga-ajax-atc');
      if (btn) {
        btn.dataset.variantId = chip.dataset.variantId;
        const avail = chip.dataset.available === 'true';
        btn.disabled = !avail;
        btn.textContent = avail ? 'Add to cart' : 'Sold out';
      }
      return;
    }

    const atc = e.target.closest('.ga-ajax-atc');
    if (!atc || atc.disabled) return;
    const card = atc.closest('[data-ga-card]');
    const errEl = card ? card.querySelector('[data-ga-card-err]') : null;
    if (errEl) errEl.hidden = true;
    const variantId = parseInt(atc.dataset.variantId, 10);
    if (!variantId) return;

    atc.disabled = true;
    atc.textContent = 'Adding…';

    fetch(window.Shopify.routes.root + 'cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ items: [{ id: variantId, quantity: 1 }] })
    })
      .then(async function (res) {
        const body = await res.json();
        if (!res.ok) throw new Error(body.description || 'Could not add to cart');
        return body;
      })
      .then(async function () {
        atc.textContent = 'Added';
        atc.classList.add('is-added');
        await updateCartCounts();
        await refreshCartDrawer();
        setTimeout(function () {
          atc.classList.remove('is-added');
          atc.disabled = false;
          atc.textContent = atc.dataset.defaultLabel || 'Add to cart';
        }, 1500);
      })
      .catch(function (err) {
        atc.disabled = false;
        atc.textContent = atc.dataset.defaultLabel || 'Add to cart';
        if (errEl) {
          errEl.textContent = err.message;
          errEl.hidden = false;
        }
      });
  });
})();
