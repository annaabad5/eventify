/* Mounts the existing Eventify creative React components into the deck.
   Each slot:  <div class="creative" data-comp="IGFeed" data-w="1080" data-h="1920" data-rh="540"></div>
   We size the slot to (w*scale) × rh, where scale = rh / h, and render the
   1080×1920 (or 1080×1350, 1920×1080) component inside a transform:scale wrapper. */
(function () {
  function ready() {
    var slots = document.querySelectorAll('.creative[data-comp]');
    for (var i = 0; i < slots.length; i++) {
      if (!window[slots[i].dataset.comp]) return false;
    }
    return !!(window.React && window.ReactDOM);
  }

  function mount() {
    if (!ready()) { setTimeout(mount, 60); return; }
    var slots = document.querySelectorAll('.creative[data-comp]');
    slots.forEach(function (s) {
      if (s.dataset.mounted) return;
      var w = +s.dataset.w, h = +s.dataset.h, rh = +s.dataset.rh;
      var scale = rh / h;
      s.style.width = Math.round(w * scale) + 'px';
      s.style.height = rh + 'px';
      var inner = document.createElement('div');
      inner.style.width = w + 'px';
      inner.style.height = h + 'px';
      inner.style.transformOrigin = 'top left';
      inner.style.transform = 'scale(' + scale + ')';
      inner.style.position = 'absolute';
      inner.style.top = '0';
      inner.style.left = '0';
      s.appendChild(inner);
      try {
        ReactDOM.createRoot(inner).render(React.createElement(window[s.dataset.comp]));
      } catch (e) { /* noop */ }
      s.dataset.mounted = '1';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
