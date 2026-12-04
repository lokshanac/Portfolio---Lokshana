(function () {
  /* ---- swinging badge ---- */
  var pend = document.getElementById('pendulum');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var theta = reduce ? 0 : 0.35, omega = 0, dragging = false, last = performance.now(), t = 0;
  var W2 = 9, DAMP = 0.42, FORCE = 0.07, FREQ = 2.6;
  function pivot() { var r = pend.getBoundingClientRect(); var cx = r.left + r.width / 2; return { x: cx, y: r.top - 0 }; }
  var pv = null;
  function setAngle(a) { pend.style.transform = 'rotate(' + a + 'rad)'; }
  function frame(now) {
    var dt = Math.min((now - last) / 1000, 1 / 30); last = now; t += dt;
    if (!dragging) {
      var alpha = -W2 * Math.sin(theta) - DAMP * omega + FORCE * Math.sin(FREQ * t);
      omega += alpha * dt; theta += omega * dt;
    }
    setAngle(theta);
    requestAnimationFrame(frame);
  }
  function angleFrom(e) {
    var dx = e.clientX - pv.x, dy = Math.max(e.clientY - pv.y, 40);
    return Math.max(-1, Math.min(1, Math.atan2(-dx, dy)));
  }
  var lastA = 0, lastT = 0;
  pend.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('a')) return;
    dragging = true; pend.classList.add('dragging');
    var cur = theta; setAngle(0);
    pv = pivot(); setAngle(cur);
    try { pend.setPointerCapture(e.pointerId); } catch (err) {}
    lastA = theta; lastT = performance.now(); omega = 0;
  });
  pend.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var a = angleFrom(e), n = performance.now();
    var dtm = Math.max((n - lastT) / 1000, 0.001);
    omega = 0.6 * omega + 0.4 * ((a - lastA) / dtm);
    lastA = a; lastT = n; theta = a;
  });
  function release() { if (!dragging) return; dragging = false; pend.classList.remove('dragging'); omega = Math.max(-6, Math.min(6, omega)); }
  pend.addEventListener('pointerup', release);
  pend.addEventListener('pointercancel', release);
  if (!reduce) requestAnimationFrame(frame); else setAngle(0);

  /* ---- case study scroller ---- */
  var track = document.getElementById('track');
  var slides = track.querySelectorAll('.slide');
  var prev = document.getElementById('prev'), next = document.getElementById('next'), counter = document.getElementById('counter');
  function current() {
    var best = 0, bd = Infinity, left = track.scrollLeft;
    for (var i = 0; i < slides.length; i++) {
      var d = Math.abs(slides[i].offsetLeft - slides[0].offsetLeft - left);
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }
  function update() {
    var i = current();
    counter.textContent = '0' + (i + 1) + ' / 0' + slides.length;
    prev.disabled = i === 0; next.disabled = i === slides.length - 1;
  }
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  }
  prev.addEventListener('click', function () { go(current() - 1); });
  next.addEventListener('click', function () { go(current() + 1); });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
  });
  track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
  window.addEventListener('resize', update);
  update();

  /* ---- copy email ---- */
  var copyBtn = document.getElementById('copy'), copied = document.getElementById('copied');
  copyBtn.addEventListener('click', function () {
    var addr = 'lupomudra@gmail.com';
    try {
      navigator.clipboard.writeText(addr).then(function () { copied.textContent = 'Copied ' + addr; }, function () { copied.textContent = 'Copy blocked. The address is ' + addr; });
    } catch (e) { copied.textContent = 'Copy blocked. The address is ' + addr; }
  });
})();
