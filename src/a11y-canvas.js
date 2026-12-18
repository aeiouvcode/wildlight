/* A keyboard user must be able to find and SEE the valley, and a touch user must see no change.
 *
 * The keys already work: src/valley.js binds keydown/keyup on the window, so Arrow/WASD movement and
 * Shift-sprint fire without any focus at all. What was missing is disclosure - the renderer's canvas
 * had no name, no tab stop and nothing said the keys existed - so this names it, puts it in the tab
 * order, and paints a ring only after the first real key press. A file rather than an inline script so
 * the rule and its reason live together in the repository.
 */
(function () {
  var root = document.documentElement, set = false;
  window.addEventListener('keydown', function () { if (!set) { set = true; root.classList.add('kb'); } }, true);
  var tries = 0;
  (function find() {
    var mount = document.getElementById('mount');
    var c = mount ? mount.querySelector('canvas') : null;
    if (c && c.clientWidth >= 40 && c.clientHeight >= 40) {
      // the ring layer goes inside <body>: this script can run before body exists, and a layer
      // appended to <html> would never match body:has(canvas:focus) - it would silently not paint.
      var ring = document.createElement('div');
      ring.className = 'a11y-ring';
      ring.setAttribute('aria-hidden', 'true');
      document.body.appendChild(ring);
      c.setAttribute('tabindex', '0');
      c.setAttribute('role', 'application');
      c.setAttribute('aria-label', 'Wildlight, a forest valley run. Arrow keys or W A S D move, Shift sprints.');
      return;
    }
    if (tries++ < 300) requestAnimationFrame(find);
  })();
})();
