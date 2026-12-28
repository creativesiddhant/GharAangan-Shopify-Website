/* GA: Sticky buy bar custom element using IntersectionObserver */
class GaStickyAtc extends HTMLElement {
  connectedCallback() {
    const target = document.querySelector(this.dataset.watch || '#GaMainAtcBtn');
    if (!target) return;
    this.observer = new IntersectionObserver(([entry]) => {
      const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      this.toggleAttribute('data-visible', passed);
      this.inert = !passed;
    });
    this.observer.observe(target);
  }
  disconnectedCallback() {
    if (this.observer) this.observer.disconnect();
  }
}
if (!customElements.get('ga-sticky-atc')) {
  customElements.define('ga-sticky-atc', GaStickyAtc);
}
