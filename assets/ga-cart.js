/* GA: Lightweight vanilla AJAX Add-to-Cart, Variant Chip & aria-live handler */
(function () {
  function announce(msg) {
    var region = document.getElementById('GaCartStatus');
    if (region) {
      region.textContent = '';
      setTimeout(function () { region.textContent = msg; }, 20);
    }
  }

  function applyCartCount(count) {
    document.querySelectorAll('[data-ga-cart-count]').forEach(function (el) {
      el.textContent = count;
      if (el.classList.contains('ga-bottom-nav__badge')) {
        el.hidden = count <= 0;
      }
    });
    var bubble = document.getElementById('cart-icon-bubble');
    if (bubble) bubble.setAttribute('aria-label', 'Cart, ' + count + ' items');
  }

  async function syncCartAndDrawer(sectionsData) {
    var drawer = document.querySelector('cart-drawer');
    if (drawer && sectionsData && sectionsData['cart-drawer']) {
      if (typeof drawer.renderContents === 'function') {
        drawer.renderContents({ sections: sectionsData });
      } else {
        var doc = new DOMParser().parseFromString(sectionsData['cart-drawer'], 'text/html');
        var next = doc.querySelector('cart-drawer');
        if (next) drawer.innerHTML = next.innerHTML;
        drawer.classList.remove('is-empty');
        var overlay = drawer.querySelector('#CartDrawer-Overlay');
        if (overlay && typeof drawer.close === 'function') {
          overlay.addEventListener('click', drawer.close.bind(drawer));
        }
        if (typeof drawer.open === 'function') drawer.open();
      }
    }
    try {
      var res = await fetch(window.Shopify.routes.root + 'cart.js', { headers: { Accept: 'application/json' } });
      if (res.ok) {
        var cart = await res.json();
        applyCartCount(cart.item_count);
        return cart.item_count;
      }
    } catch (_) {}
    return null;
  }

  document.addEventListener('click', function (e) {
    /* Variant chip on product card */
    var chip = e.target.closest('[data-ga-variant-chip]');
    if (chip) {
      var card = chip.closest('[data-ga-card]');
      if (!card) return;
      card.querySelectorAll('[data-ga-variant-chip]').forEach(function (c) {
        c.classList.remove('is-selected');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('is-selected');
      chip.setAttribute('aria-pressed', 'true');

      var now = card.querySelector('.ga-price__now');
      if (now) now.textContent = chip.dataset.price;

      var priceWrap = card.querySelector('[data-ga-price]');
      var mrp = card.querySelector('.ga-price__mrp');
      if (chip.dataset.compare && priceWrap) {
        if (!mrp) {
          mrp = document.createElement('s');
          mrp.className = 'ga-price__mrp';
          priceWrap.appendChild(mrp);
        }
        mrp.textContent = chip.dataset.compare;
      } else if (mrp) {
        mrp.remove();
      }

      var flag = card.querySelector('.ga-pcard__flag');
      if (chip.dataset.flag) {
        if (!flag) {
          flag = document.createElement('span');
          flag.className = 'ga-pcard__flag';
          var media = card.querySelector('.ga-pcard__media');
          if (media) media.prepend(flag);
        }
        flag.textContent = chip.dataset.flag;
      } else if (flag) {
        flag.remove();
      }

      var btn = card.querySelector('.ga-ajax-atc');
      if (btn) {
        btn.dataset.variantId = chip.dataset.variantId;
        var avail = chip.dataset.available === 'true';
        btn.dataset.available = avail ? 'true' : 'false';
        btn.disabled = !avail;
        btn.textContent = avail ? (btn.dataset.defaultLabel || 'Add to cart') : 'Sold out';
      }
      announce('Selected ' + chip.textContent.trim() + ', ' + chip.dataset.price);
      return;
    }

    /* Card AJAX Add to Cart */
    var atc = e.target.closest('.ga-ajax-atc');
    if (!atc || atc.disabled) return;
    var pcard = atc.closest('[data-ga-card]');
    var errEl = pcard ? pcard.querySelector('[data-ga-card-err]') : null;
    if (errEl) errEl.hidden = true;
    var variantId = parseInt(atc.dataset.variantId, 10);
    if (!variantId) return;

    atc.disabled = true;
    atc.textContent = 'Adding…';

    fetch(window.Shopify.routes.root + 'cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        items: [{ id: variantId, quantity: 1 }],
        sections: 'cart-drawer'
      })
    })
      .then(async function (res) {
        var body = await res.json();
        if (!res.ok) throw new Error(body.description || 'Could not add to cart');
        return body;
      })
      .then(async function (body) {
        atc.textContent = 'Added';
        atc.classList.add('is-added');
        var count = await syncCartAndDrawer(body.sections);
        announce('Added to cart.' + (count !== null ? ' ' + count + ' items in cart.' : ''));
        var targetVid = atc.dataset.variantId;
        setTimeout(function () {
          atc.classList.remove('is-added');
          if (atc.dataset.variantId === targetVid) {
            var stillAvail = atc.dataset.available !== 'false';
            atc.disabled = !stillAvail;
            atc.textContent = stillAvail ? (atc.dataset.defaultLabel || 'Add to cart') : 'Sold out';
          }
        }, 1500);
      })
      .catch(function (err) {
        atc.disabled = false;
        atc.textContent = atc.dataset.defaultLabel || 'Add to cart';
        if (errEl) {
          errEl.textContent = err.message;
          errEl.hidden = false;
        }
        announce(err.message);
      });
  });

  /* Delegated click-to-load YouTube facade (no inline onclick XSS/quoting bugs) */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-ga-yt-id]');
    if (!btn) return;
    var id = btn.dataset.gaYtId;
    var title = btn.dataset.gaYtTitle || 'Video';
    var cls = btn.dataset.gaYtClass || 'ga-story__iframe';
    if (!id) return;
    var iframe = document.createElement('iframe');
    iframe.className = cls;
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
    iframe.title = title;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.allowFullscreen = true;
    btn.replaceWith(iframe);
    iframe.focus();
  });

  /* Delegated coupon copy button (safe fallback) */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-ga-copy-code]');
    if (!btn) return;
    var code = btn.dataset.gaCopyCode;
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () {
        btn.textContent = 'Code copied';
        announce('Coupon code ' + code + ' copied.');
        setTimeout(function () { btn.textContent = 'Copy code'; }, 1800);
      }).catch(function () {
        announce('Copy code: ' + code);
      });
    } else {
      announce('Copy code: ' + code);
    }
  });
})();
