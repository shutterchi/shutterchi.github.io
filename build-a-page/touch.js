(function () {
  // Hover only for things that can hover: a mouse, a trackpad, or a Pencil held above the screen.
  // Without this, phones keep a button in its hover colours after a tap. The CSS uses it as html:not(.touch).
  var html = document.documentElement, all = { capture: true, passive: true };
  if (window.matchMedia && matchMedia('(hover: none)').matches) html.classList.add('touch');
  document.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') html.classList.add('touch'); }, all);
  document.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' || (e.pointerType === 'pen' && !e.buttons)) html.classList.remove('touch'); }, all);
  document.addEventListener('pointerout', function (e) { if (e.pointerType === 'pen' && !e.relatedTarget) html.classList.add('touch'); }, all);
  document.addEventListener('touchstart', function () {}, all);   // lets iPhones show the pressed state
})();
