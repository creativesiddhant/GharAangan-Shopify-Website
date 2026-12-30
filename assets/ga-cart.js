/* GA: Lightweight vanilla AJAX Add-to-Cart, Variant Chip, Drawer Upsells & aria-live handler */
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

  async function syncCartAndDrawer(sectionsData, openDrawer) {
    var drawer = document.querySelector('cart-drawer');
    if (drawer && sectionsData && sectionsData['cart-drawer']) {
      try {
        var doc = new DOMParser().parseFromString(sectionsData['cart-drawer'], 'text/html');
        var nextDrawer = doc.querySelector('#CartDrawer');
        var curDrawer = drawer.querySelector('#CartDrawer');
        if (nextDrawer && curDrawer) {
          curDrawer.innerHTML = nextDrawer.innerHTML;
        }
        var nextOuter = doc.querySelector('cart-drawer');
        if (nextOuter) {
          drawer.classList.toggle('is-empty', nextOuter.classList.contains('is-empty'));
        } else {
          drawer.classList.remove('is-empty');
        }
        var overlay = drawer.querySelector('#CartDrawer-Overlay');
        if (overlay && typeof drawer.close === 'function') {
          overlay.addEventListener('click', drawer.close.bind(drawer));
        }
        if (openDrawer && typeof drawer.open === 'function') {
          drawer.open();
        }
      } catch (e) {
        console.error('GA drawer update failed:', e);
      }
    }

    if (sectionsData && sectionsData['cart-icon-bubble']) {
      try {
        var bDoc = new DOMParser().parseFromString(sectionsData['cart-icon-bubble'], 'text/html');
        var nextBubble = bDoc.querySelector('.shopify-section');
        var curBubble = document.getElementById('cart-icon-bubble');
        if (nextBubble && curBubble) {
          curBubble.innerHTML = nextBubble.innerHTML;
        }
      } catch (e) {
        console.error('GA bubble update failed:', e);
      }
    }

    try {
      var res = await fetch((window.Shopify && window.Shopify.routes ? window.Shopify.routes.root : '/') + 'cart.js', {
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        var cart = await res.json();
        applyCartCount(cart.item_count);
        return cart.item_count;
      }
    } catch (_) {}
    return null;
  }

  /* Keep GA bottom-nav badge & drawer state in sync whenever Dawn CartItems updates qty/remove */
  if (typeof subscribe === 'function' && typeof PUB_SUB_EVENTS !== 'undefined') {
    try {
      subscribe(PUB_SUB_EVENTS.cartUpdate, function (event) {
        if (event && event.cartData && typeof event.cartData.item_count === 'number') {
          applyCartCount(event.cartData.item_count);
        }
      });
    } catch (_) {}
  }

  function addVariantToCart(variantId, btn, errEl, openDrawer, imgEl, showToast) {
    if (window.GaAtc) {
      return window.GaAtc.enqueue({
        items: [{ id: variantId, quantity: 1 }],
        btn: btn,
        errEl: errEl,
        imgEl: imgEl,
        openDrawer: !!openDrawer,
        showToast: !!showToast,
        variantKey: 'card:' + variantId
      });
    }
    var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) ? window.Shopify.routes.root : '/';
    var prevLabel = btn.dataset.defaultLabel || btn.textContent.trim() || 'Add to cart';
    if (errEl) errEl.hidden = true;
    btn.disabled = true;
    btn.textContent = 'Adding…';
    fetch(root + 'cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ items: [{ id: variantId, quantity: 1 }], sections: 'cart-drawer,cart-icon-bubble' })
    })
      .then(async function (res) {
        var body = await res.json();
        if (!res.ok) throw new Error(body.description || body.message || 'Could not add to cart');
        return body;
      })
      .then(async function (body) {
        btn.textContent = 'Added ✓';
        btn.classList.add('is-added');
        var count = await syncCartAndDrawer(body.sections, openDrawer);
        announce('Added to cart.' + (count !== null ? ' ' + count + ' items in cart.' : ''));
        setTimeout(function () {
          btn.classList.remove('is-added');
          btn.disabled = btn.dataset.available === 'false';
          btn.textContent = btn.dataset.available === 'false' ? 'Sold out' : prevLabel;
        }, 1400);
      })
      .catch(function (err) {
        btn.disabled = false;
        btn.textContent = prevLabel;
        if (errEl) { errEl.textContent = err.message || 'Could not add to cart'; errEl.hidden = false; }
        announce(err.message || 'Could not add to cart');
      });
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
      if (chip.dataset.variantUrl) {
        card.querySelectorAll('.ga-pcard__media, .ga-pcard__title').forEach(function (link) {
          link.setAttribute('href', chip.dataset.variantUrl);
        });
      }
      if (chip.dataset.imgSrc) {
        var mainImg = card.querySelector('.ga-pcard__img--main');
        if (mainImg) {
          mainImg.src = chip.dataset.imgSrc;
          if (chip.dataset.imgSrcset) mainImg.srcset = chip.dataset.imgSrcset;
        }
      }
      announce('Selected ' + chip.textContent.trim() + ', ' + chip.dataset.price);
      return;
    }

    /* Card AJAX Add to Cart (show "Added, view cart" toast instead of opening drawer) */
    var atc = e.target.closest('.ga-ajax-atc');
    if (atc && !atc.disabled) {
      var pcard = atc.closest('[data-ga-card]');
      var errEl = pcard ? pcard.querySelector('[data-ga-card-err]') : null;
      var cardImg = pcard ? pcard.querySelector('.ga-pcard__img--main') : null;
      var variantId = parseInt(atc.dataset.variantId, 10);
      if (variantId) addVariantToCart(variantId, atc, errEl, false, cardImg, true);
      return;
    }

    /* Cart Drawer Upsell + Add */
    var upsellBtn = e.target.closest('[data-ga-drawer-add]');
    if (upsellBtn && !upsellBtn.disabled) {
      var uvId = parseInt(upsellBtn.dataset.variantId, 10);
      if (uvId) {
        var onCartPage = document.body.classList.contains('template-cart');
        if (onCartPage) {
          upsellBtn.disabled = true;
          upsellBtn.textContent = 'Adding…';
          var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) ? window.Shopify.routes.root : '/';
          fetch(root + 'cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ items: [{ id: uvId, quantity: 1 }] })
          }).then(function (r) {
            if (r.ok) window.location.reload();
            else { upsellBtn.disabled = false; upsellBtn.textContent = '+ Add'; }
          }).catch(function () {
            upsellBtn.disabled = false; upsellBtn.textContent = '+ Add';
          });
        } else {
          addVariantToCart(uvId, upsellBtn, null, true);
        }
      }
      return;
    }

    /* Cart Drawer Upsell Prev/Next scroll buttons */
    var navBtn = e.target.closest('[data-ga-upsell-nav]');
    if (navBtn) {
      var wrap = navBtn.closest('[data-ga-upsell]');
      var track = wrap ? wrap.querySelector('[data-ga-upsell-track]') : null;
      if (track) {
        var dir = navBtn.dataset.gaUpsellNav === 'prev' ? -1 : 1;
        track.scrollBy({ left: dir * 260, behavior: 'smooth' });
      }
      return;
    }
  });

  /* Mobile bottom-nav Cart opens Cart Drawer when available */
  document.addEventListener('click', function (e) {
    var bottomCart = e.target.closest('[data-ga-bottom-cart]');
    if (!bottomCart) return;
    var drawer = document.querySelector('cart-drawer');
    if (drawer && typeof drawer.open === 'function' && !document.body.classList.contains('template-cart')) {
      e.preventDefault();
      drawer.open(bottomCart);
    }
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

  /* Sync cart count & drawer when returning via Back button (bfcache) from checkout or another page */
  function refreshCartFromServer() {
    var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) ? window.Shopify.routes.root : '/';
    fetch(root + '?sections=cart-drawer,cart-icon-bubble', {
      cache: 'no-store',
      headers: { Accept: 'application/json' }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (sections) {
        if (sections) return syncCartAndDrawer(sections, false);
        return fetch(root + 'cart.js', { cache: 'no-store', headers: { Accept: 'application/json' } })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (cart) { if (cart) applyCartCount(cart.item_count); });
      })
      .catch(function () {});
  }

  window.addEventListener('pageshow', function (event) {
    var navEntries = window.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation') : [];
    var isBackForward = navEntries && navEntries[0] && navEntries[0].type === 'back_forward';
    if (event.persisted || isBackForward) {
      refreshCartFromServer();
    }
  });
})();
