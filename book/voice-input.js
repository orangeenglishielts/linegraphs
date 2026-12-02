/* Orange English: speak-to-type button for every writing box.
   Uses the browser's built-in speech recognition (Chrome, Edge, Safari).
   Where it isn't supported (e.g. Firefox, some in-app browsers) or the page
   isn't allowed to use the microphone (e.g. inside an embed without permission),
   no button is shown, and the phone keyboard's own microphone still works. */
(function () {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  try {
    var fp = document.permissionsPolicy || document.featurePolicy;
    if (fp && fp.allowsFeature && !fp.allowsFeature('microphone')) return;
  } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '.oe-microw{display:flex;align-items:center;justify-content:flex-end;gap:10px;margin:2px 0 6px}' +
    '.oe-microw[hidden]{display:none}' +
    '.oe-mic-note{flex:1;font:13px/1.4 Inter,system-ui,sans-serif;color:#5a5a5a;margin:0}' +
    '.oe-mic{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 14px;border-radius:999px;border:1.5px solid #F88B48;' +
    'background:#fff;color:#A84A12;font:600 14px/1 Inter,system-ui,sans-serif;cursor:pointer}' +
    '.oe-mic svg{width:18px;height:18px}' +
    '.oe-mic:focus-visible{outline:3px solid #292929;outline-offset:2px}' +
    '.oe-mic.on{background:#F88B48;color:#fff;animation:oeMicPulse 1.4s ease-in-out infinite}' +
    '@keyframes oeMicPulse{0%,100%{box-shadow:0 0 0 0 rgba(248,139,72,.5)}50%{box-shadow:0 0 0 8px rgba(248,139,72,0)}}' +
    '@media (prefers-reduced-motion:reduce){.oe-mic.on{animation:none}}';
  document.head.appendChild(css);

  var MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/></svg>';
  var active = null; // {rec, btn, ta, note}

  function stop() {
    if (!active) return;
    try { active.rec.stop(); } catch (e) {}
  }

  function insert(ta, text) {
    text = text.trim();
    if (!text) return;
    var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
    if (typeof s !== 'number' || document.activeElement !== ta) { s = e = v.length; }
    var before = v.slice(0, s), after = v.slice(e);
    // Capitalise at the start or after a full stop
    if (!before.trim() || /[.!?]\s*$/.test(before)) text = text.charAt(0).toUpperCase() + text.slice(1);
    if (before && !/\s$/.test(before)) text = ' ' + text;
    if (after && !/^\s/.test(after)) text = text + ' ';
    var max = ta.maxLength > 0 ? ta.maxLength : Infinity;
    var out = (before + text + after).slice(0, max);
    ta.value = out;
    var pos = Math.min(before.length + text.length, out.length);
    try { ta.setSelectionRange(pos, pos); } catch (err) {}
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function start(ta, btn, note) {
    if (active) { var same = active.ta === ta; stop(); if (same) return; }
    var rec = new SR();
    rec.lang = 'en-GB';
    rec.continuous = true;
    rec.interimResults = false;
    active = { rec: rec, btn: btn, ta: ta, note: note };
    rec.onresult = function (ev) {
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) insert(ta, ev.results[i][0].transcript);
      }
    };
    rec.onerror = function (ev) {
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        note.textContent = 'Your browser blocked the microphone. Allow it in your browser settings, or use the microphone on your keyboard.';
      } else if (ev.error === 'no-speech') {
        note.textContent = 'I didn’t hear anything. Tap Speak and try again.';
      } else {
        note.textContent = 'Speaking isn’t working here. Try the microphone on your keyboard instead.';
      }
    };
    rec.onend = function () {
      btn.classList.remove('on');
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Speak instead of typing');
      btn.lastChild.textContent = 'Speak';
      if (note.textContent.indexOf('Listening') === 0) note.textContent = '';
      if (active && active.rec === rec) active = null;
    };
    try {
      rec.start();
      btn.classList.add('on');
      btn.setAttribute('aria-pressed', 'true');
      btn.setAttribute('aria-label', 'Stop speaking');
      btn.lastChild.textContent = 'Stop';
      note.textContent = 'Listening… tap Stop when you’ve finished, then check your spelling and punctuation.';
    } catch (e) { active = null; }
  }

  function attach(ta) {
    if (ta.dataset.oeMic || ta.readOnly || ta.disabled) return;
    ta.dataset.oeMic = '1';
    // The row sits just above the box, so the box keeps its place in the page
    // (the book's word count and step-by-step reveal rely on that).
    var row = document.createElement('div');
    row.className = 'oe-microw';
    var note = document.createElement('p');
    note.className = 'oe-mic-note';
    note.setAttribute('aria-live', 'polite');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'oe-mic';
    btn.innerHTML = MIC + '<span class="oe-mic-t">Speak</span>';
    btn.title = 'Speak instead of typing';
    btn.setAttribute('aria-label', 'Speak instead of typing');
    btn.setAttribute('aria-pressed', 'false');
    row.appendChild(note);
    row.appendChild(btn);
    ta.parentNode.insertBefore(row, ta);
    // Only show the row while its writing box is actually visible
    function sync() {
      var shown = ta.offsetWidth > 0 && ta.offsetHeight > 0;
      row.hidden = !shown;
      if (!shown) { note.textContent = ''; if (active && active.ta === ta) stop(); }
    }
    if (window.ResizeObserver) new ResizeObserver(sync).observe(ta);
    sync();
    btn.addEventListener('mousedown', function (e) { e.preventDefault(); }); // keep the cursor in the box
    btn.addEventListener('click', function () { start(ta, btn, note); });
  }

  function scan(root) {
    if (!root.querySelectorAll) return;
    if (root.tagName === 'TEXTAREA') attach(root);
    var list = root.querySelectorAll('textarea');
    for (var i = 0; i < list.length; i++) attach(list[i]);
  }

  function init() {
    scan(document.body);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) { m.addedNodes.forEach(scan); });
    }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
