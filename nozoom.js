/* lock pinch / double-tap / ctrl+wheel zoom (iOS Safari ignores user-scalable=no) */
(function () {
  var opt = { passive: false };
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (t) {
    document.addEventListener(t, function (e) { e.preventDefault(); }, opt);
  });
  var last = 0;
  document.addEventListener('touchend', function (e) {
    var n = Date.now();
    if (n - last < 300) e.preventDefault();
    last = n;
  }, opt);
  document.addEventListener('touchmove', function (e) {
    if (e.touches.length > 1) e.preventDefault();
  }, opt);
  document.addEventListener('wheel', function (e) { if (e.ctrlKey) e.preventDefault(); }, opt);
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '0'].indexOf(e.key) > -1) e.preventDefault();
  });
})();
