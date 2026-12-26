/* © 2026 Orange English (orangeenglish.nl). All rights reserved. May not be copied, shared or reused without written permission. */
/* Where students stop: keeps a short note of the last place a student was (which game, or which
   page of the book) and roughly how long they spent in each place. It is saved with their
   progress (progress-sync.js) under oe-linebook-v1-trail. It never records what they type.
   Load this BEFORE progress-sync.js, so the last note is written before the final save.
     {v:1, at:'game 2', t:<last seen, seconds>, s:<active seconds>, taps, opens, dev, p:{place:seconds}} */
(function () {
  var KEY = 'oe-linebook-v1-trail', POS = 'oe-linebook-v1-pos', IDLE = 60000;
  function read(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function device() {
    var u = navigator.userAgent || '';
    if (/Instagram/i.test(u)) return 'instagram app';
    if (/FBAN|FBAV|FB_IAB/i.test(u)) return 'facebook app';
    return /Mobi|Android|iPhone/i.test(u) ? 'phone' : 'computer';
  }
  function place() {
    var g = document.getElementById('warmup');
    if (g) {
      var t = (g.querySelector('.tag') || {}).textContent || '', m = /Game (\d)/.exec(t);
      return m ? 'game ' + m[1] + (/Practice/.test(t) ? ' practice' : '') : /profile/i.test(t) ? 'game results' : 'game';
    }
    var sp = window.BOOK && window.BOOK.SPREADS, p = read(POS) || { s: 0, side: 'left' }, one = sp && sp[p.s || 0];
    if (!one) return null;
    var ov = document.getElementById('ov');
    if (ov && !ov.hidden && ov.querySelector('.fbgate')) return 'feedback before chapter 2';
    return one.id + (p.side === 'right' ? ' right' : ' left');
  }
  var d = null, cur = null, unsaved = 0, early = false, lastTouch = Date.now(), lastTick = Date.now(), started = false;
  function load() { var x = read(KEY); return x && x.v === 1 && x.p ? x : { v: 1, s: 0, taps: 0, opens: 0, p: {} }; }
  function write() {
    if (!d || !cur) return;
    unsaved = 0; d.at = cur; d.t = Math.round(Date.now() / 1000); d.dev = device();
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }
  function tick() {
    var now = Date.now(), gap = now - lastTick; lastTick = now;
    if (document.visibilityState === 'hidden') return;
    var at = place(); if (!at) return;
    if (!started) { started = true; d = load(); d.opens++; cur = at; write(); return; }
    if (gap < 5000 && now - lastTouch < IDLE) { var s = gap / 1000; d.s = +(d.s + s).toFixed(1); d.p[cur] = +((d.p[cur] || 0) + s).toFixed(1); unsaved += s; }
    /* saved on every move, after the first 10 seconds and then once a minute, in case the app is closed suddenly */
    if (at !== cur) { cur = at; write(); } else if (unsaved >= (early ? 60 : 10)) { early = true; write(); }
  }
  ['pointerdown', 'keydown', 'scroll', 'touchmove'].forEach(function (n) {
    document.addEventListener(n, function () { lastTouch = Date.now(); if (n === 'pointerdown' && d) d.taps++; }, { capture: true, passive: true });
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') write(); else lastTouch = lastTick = Date.now(); });
  window.addEventListener('pagehide', write);
  setInterval(tick, 1000);
})();
