/* © 2026 Orange English (orangeenglish.nl). All rights reserved.
   ==========================================================================
   "How strong is your Task 1?" game diagnostic (test version, Dec 2026)
   Five short thumb-only rounds, shown before Chapter 1 to new students:
     1 Draw the line ........ reading a graph        (Chapter 1)
     2 In or out? ........... choosing key features  (Chapter 1)
     3 Shape match (30 s) ... trend verbs            (Chapter 2)
     4 Tap the mistake ...... grammar for data       (Chapter 3)
     5 True or false ........ comparisons            (Chapter 4)
   Ends with a Task 1 profile, a focus chapter and Play again / Share.
   Settings (set before this script loads):
     window.OE_NS        storage prefix for the book   (default oe-linebook-v1-)
     window.OE_DIAG_KEY  key for the diagnostic result (default oe-diagnostic-before)
   Saves NS+'game' = {done:1,...} or {skip:1}, and DIAG_KEY = {total (of 12), score, date, game:1}.
   Add ?game=1 to the address to see it again.
   ========================================================================== */
(function () {
  var NS = window.OE_NS || 'oe-linebook-v1-';
  var DIAG_KEY = window.OE_DIAG_KEY || 'oe-diagnostic-before';
  function get(k) { try { return JSON.parse(localStorage.getItem(NS + k)); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} }

  function shouldShow() {
    if (/[?&]game=1/.test(location.search)) return true;
    if (get('game')) return false;
    var res = get('results'); if (res && Object.keys(res).length) return false;
    var pos = get('pos'); if (pos && pos.s > 0) return false;
    return true;
  }
  var DEMAND = !!window.OE_GAME_ON_DEMAND && !/[?&]game=1/.test(location.search);
  if (!DEMAND) { if (!shouldShow()) return; window.oeWarmupShown = true; }

  /* ---------------- content ---------------- */
  var NEWS = { x: ['2004', '2008', '2012', '2016', '2020', '2024'], online: [18, 30, 45, 58, 70, 74], print: [64, 60, 52, 41, 30, 26] };

  var CARDS = [
    { t: 'Online reading overtook print between 2012 and 2016.', keep: 1, why: 'A crossover is one of the most important features to report.' },
    { t: 'Print reading fell from 64% to 26%.', keep: 1, why: 'Start and end points of a line are key features.' },
    { t: 'Online reading rose steadily over the period.', keep: 1, why: 'The overall trend is the first thing to report.' },
    { t: 'The rise in online reading slowed after 2020.', keep: 1, why: 'A change in speed is a significant feature.' },
    { t: 'People prefer online news because it is free.', keep: 0, why: 'That explains why. Task 1 only reports what the graph shows.' },
    { t: 'Print newspapers will probably disappear soon.', keep: 0, why: 'That’s a prediction. The graph doesn’t show the future.' },
    { t: 'The graph has two lines and six years.', keep: 0, why: 'That describes the picture, not the data.' },
    { t: 'Older people still like reading newspapers.', keep: 0, why: 'The graph says nothing about age.' }
  ];

  /* trend shapes: points on a 0..100 box (y up) */
  var SHAPES = [
    { v: 'rose steadily', p: [[0, 15], [100, 85]] },
    { v: 'surged', p: [[0, 20], [60, 25], [80, 85], [100, 90]] },
    { v: 'plummeted', p: [[0, 85], [55, 80], [75, 15], [100, 10]] },
    { v: 'declined gradually', p: [[0, 75], [100, 40]] },
    { v: 'levelled off', p: [[0, 10], [50, 75], [100, 78]] },
    { v: 'fluctuated', p: [[0, 50], [15, 75], [30, 35], [45, 70], [60, 30], [75, 68], [90, 38], [100, 55]] },
    { v: 'peaked', p: [[0, 15], [50, 88], [100, 20]] },
    { v: 'remained stable', p: [[0, 52], [100, 50]] },
    { v: 'hit a low', p: [[0, 82], [50, 12], [100, 75]] },
    { v: 'dipped slightly', p: [[0, 62], [45, 62], [60, 48], [75, 62], [100, 63]] }
  ];

  var MISTAKES = [
    { s: 'Online reading rised steadily over the period.', w: 2, fix: 'rose', why: '“Rise” is irregular: rise, rose, risen.' },
    { s: 'Print reading droped sharply after 2012.', w: 2, fix: 'dropped', why: 'Double the p: drop, dropped.' },
    { s: 'In 2004, print reading is at 64%.', w: 4, fix: 'was', why: '2004 is finished, so use the past tense.' },
    { s: 'The number of online readers were higher in 2024.', w: 5, fix: 'was', why: 'The subject is “the number”, which is singular.' },
    { s: 'Print reading fell to 26% at 2024.', w: 5, fix: 'in', why: 'Years always take “in”.' },
    { s: 'Online reading saw an steady rise over the period.', w: 3, fix: 'a', art: 1, why: '“Steady” starts with a consonant sound.' },
    { s: 'There was a sharp fall in the print reading after 2012.', w: 6, fix: 'no article', art: 1, why: '“Print reading” is general here, so it doesn’t need “the”.' },
    { s: 'Online reading overtook a print between 2012 and 2016.', w: 3, fix: 'no article', art: 1, why: '“Print” is uncountable here, so it can’t take “a”.' }
  ];

  var FACTS = [
    { s: 'Online reading was higher than print in 2016.', a: 1, why: '58% online against 41% print.' },
    { s: 'Print reading fell by more than half over the period.', a: 1, why: 'From 64% to 26%.' },
    { s: 'Online reading roughly quadrupled.', a: 1, why: 'From 18% to 74%: about four times as high.' },
    { s: 'The two lines crossed before 2008.', a: 0, why: 'They crossed between 2012 and 2016.' },
    { s: 'Print reading rose after 2016.', a: 0, why: 'It kept falling, to 26% in 2024.' },
    { s: 'In 2024, online reading was nearly three times print reading.', a: 1, why: '74% against 26%: almost three times.' },
    { s: 'Online reading grew fastest between 2020 and 2024.', a: 0, why: 'Only 4 points then. The fastest growth was earlier.' }
  ];

  var SKILLS = [
    { k: 'read', n: 'Reading the graph', ch: 1, go: 'c1-s1' },
    { k: 'feat', n: 'Choosing key features', ch: 1, go: 'c1-s2' },
    { k: 'verb', n: 'Trend verbs', ch: 2, go: 'c2-open' },
    { k: 'gram', n: 'Grammar for data', ch: 3, go: 'c3-open' },
    { k: 'comp', n: 'Comparisons', ch: 4, go: 'c4-open' }
  ];

  /* ---------------- helpers ---------------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var css =
    "@font-face{font-family:'OE Caveat';src:url(cert/Caveat.woff2) format('woff2');font-weight:600;font-display:swap}" +
    "#warmup.oeg{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;background:#FBF9F4;background-image:radial-gradient(rgba(41,41,41,.07) 1px,transparent 1.2px);background-size:14px 14px;color:#292929;font-family:Inter,system-ui,sans-serif;overflow:hidden}" +
    ".oeg *{box-sizing:border-box}.oeg [hidden]{display:none!important}" +
    ".oeg .bar{flex:0 0 auto;max-width:480px;width:100%;margin:0 auto;padding:14px 18px 6px;display:flex;align-items:center;gap:12px}" +
    ".oeg .x{background:none;border:0;font:500 13px Inter,sans-serif;color:#6E6B64;text-decoration:underline;cursor:pointer;padding:8px 0}" +
    ".oeg .prog{flex:1;height:10px;border-radius:99px;background:rgba(41,41,41,.1);overflow:hidden}.oeg .prog i{display:block;height:100%;width:0;background:#F88B48;border-radius:99px;transition:width .4s ease}" +
    ".oeg .xp{font:800 14px Inter,sans-serif;color:#292929;min-width:58px;text-align:right}" +
    ".oeg .body{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch}" +
    ".oeg .in{max-width:480px;margin:0 auto;padding:6px 18px 24px;min-height:100%;display:flex;flex-direction:column}" +
    ".oeg .tag{font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#A84A12;margin-top:6px}" +
    ".oeg h1{font-family:Fraunces,Georgia,serif;font-weight:700;font-size:28px;line-height:1.1;margin:6px 0 6px}.oeg h1 em{font-style:normal;font-weight:inherit;color:#A84A12}" +
    ".oeg .lede{font-size:15px;color:#55534E;line-height:1.45;margin:0 0 10px}" +
    ".oeg .btn{display:block;width:100%;border:0;border-radius:12px;padding:16px 18px;font:700 17px Inter,sans-serif;cursor:pointer;background:#292929;color:#fff;box-shadow:0 4px 0 #000;margin-top:12px;-webkit-tap-highlight-color:transparent}" +
    ".oeg .btn:active{transform:translateY(3px);box-shadow:0 1px 0 #000}.oeg .btn.or{background:#F88B48;color:#292929;box-shadow:0 4px 0 #C2652A}.oeg .btn[disabled]{opacity:.3;cursor:default;box-shadow:none}" +
    ".oeg .link{display:block;margin:12px auto 0;background:none;border:0;font:500 14px Inter,sans-serif;color:#6E6B64;text-decoration:underline;cursor:pointer;padding:6px}" +
    ".oeg .push{margin-top:auto}.oeg .prac{display:inline-block;background:#292929;color:#fff;font:700 11px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:4px 9px;border-radius:99px;margin-left:8px;vertical-align:2px}.oeg .tip{font-family:'OE Caveat',cursive;font-size:22px;color:#A84A12;text-align:center;margin:2px 0 0}" +
    ".oeg .games{list-style:none;padding:0;margin:14px 0;display:grid;gap:8px}.oeg .games li{display:flex;align-items:center;gap:12px;background:#fff;border:1.5px solid rgba(41,41,41,.12);border-radius:12px;padding:10px 12px;font-size:15px}" +
    ".oeg .games b{display:block}.oeg .games small{color:#6E6B64}.oeg .games .ic{flex:0 0 34px;height:34px;border-radius:10px;background:#FDE8DA;display:grid;place-items:center;font-size:18px}" +
    ".oeg svg.ch{display:block;width:100%;height:auto;touch-action:none;user-select:none;-webkit-user-select:none;background:#fff;border-radius:12px}" +
    ".oeg .gt{font-size:10px;fill:#6E6B64}.oeg .ttl{font-size:10.5px;font-weight:600;fill:#292929}" +
    ".oeg .brief{border-left:4px solid #F88B48;padding:2px 0 2px 12px;margin:4px 0 10px;font-family:Fraunces,Georgia,serif;font-size:16.5px;line-height:1.38}.oeg .brief b{background:linear-gradient(transparent 62%,rgba(248,139,72,.35) 62%)}" +
    ".oeg .lg{display:flex;gap:14px;font-size:12px;color:#55534E;margin:6px 0 0 4px}.oeg .lg i{display:inline-block;width:18px;border-top:3px solid;vertical-align:middle;margin-right:5px}" +
    ".oeg .card{position:relative;background:#fff;border:2px solid #292929;border-radius:16px;padding:26px 20px;min-height:170px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:Fraunces,Georgia,serif;font-size:21px;line-height:1.3;margin:10px 0;touch-action:pan-y;user-select:none;-webkit-user-select:none;transition:transform .25s ease,opacity .25s ease;box-shadow:0 6px 0 rgba(41,41,41,.12)}" +
    ".oeg .card .cnt{position:absolute;top:10px;right:14px;font:600 12px Inter,sans-serif;color:#6E6B64}" +
    ".oeg .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.oeg .two .btn{margin-top:4px;font-size:16px}" +
    ".oeg .btn.no{background:#fff;color:#292929;border:2px solid #292929;box-shadow:0 4px 0 #292929}.oeg .btn.yes{background:#2B6E43;box-shadow:0 4px 0 #1B4A2C}" +
    ".oeg .fb{min-height:48px;margin:10px 0 0;font-size:15px;line-height:1.4;padding:10px 12px;border-radius:10px}.oeg .fb.ok{background:#E3F1E7;color:#1B4A2C}.oeg .fb.bad{background:#FBE5D8;color:#7A3410}.oeg .fb:empty{background:none;padding:0}" +
    ".oeg .timer{height:8px;border-radius:99px;background:rgba(41,41,41,.1);overflow:hidden;margin:6px 0 10px}.oeg .timer i{display:block;height:100%;background:#2B6E43;width:100%;transition:width 1s linear}" +
    ".oeg .shape{background:#fff;border-radius:16px;border:2px solid #292929;padding:12px;margin:4px 0 12px}.oeg .shape svg{display:block;width:100%;height:120px}" +
    ".oeg .opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}.oeg .opt{border:2px solid #292929;background:#fff;border-radius:12px;padding:14px 8px;font:700 16px Inter,sans-serif;cursor:pointer;box-shadow:0 3px 0 #292929;color:#292929;-webkit-tap-highlight-color:transparent}" +
    ".oeg .opt.ok{background:#2B6E43;color:#fff;border-color:#2B6E43;box-shadow:0 3px 0 #1B4A2C}.oeg .opt.bad{background:#A84A12;color:#fff;border-color:#A84A12;box-shadow:0 3px 0 #6E2F0A}" +
    ".oeg .sent{background:#fff;border:2px solid #292929;border-radius:16px;padding:18px 14px;margin:10px 0;font-family:Fraunces,Georgia,serif;font-size:22px;line-height:1.9;text-align:center}" +
    ".oeg .w{display:inline-block;border:0;background:none;font:inherit;padding:0 3px;margin:0 1px;border-radius:6px;cursor:pointer;border-bottom:2px dotted rgba(41,41,41,.25);color:#292929}" +
    ".oeg .w.ok{background:#2B6E43;color:#fff}.oeg .w.bad{background:#A84A12;color:#fff}.oeg .w[disabled]{cursor:default}" +
    ".oeg .combo{font:800 14px Inter,sans-serif;color:#A84A12;white-space:nowrap;opacity:0;transition:opacity .2s}.oeg .combo.on{opacity:1}" +
    ".oeg .pop{animation:oegpop .35s ease}@keyframes oegpop{0%{transform:scale(1)}40%{transform:scale(1.06)}100%{transform:scale(1)}}" +
    ".oeg .shake{animation:oegsh .35s ease}@keyframes oegsh{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}" +
    ".oeg .big{font-family:Fraunces,Georgia,serif;font-size:44px;font-weight:700;line-height:1}.oeg .hand{font-family:'OE Caveat',cursive;font-size:26px;color:#A84A12}" +
    ".oeg .prof{margin:14px 0 4px;display:grid;gap:12px}.oeg .prof .sk{font-size:14.5px;display:block}.oeg .prof .sk .lab{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:5px}.oeg .prof .sk small{color:#6E6B64;font-size:12.5px}" +
    ".oeg .prof .meter{height:12px;border-radius:99px;background:rgba(41,41,41,.1);overflow:hidden}.oeg .prof .meter i{display:block;height:100%;border-radius:99px;transition:width .8s ease}" +
    ".oeg .focus{background:#FDE8DA;border-radius:12px;padding:12px 14px;margin:14px 0 0;font-size:15px;line-height:1.45}" +
    ".oeg .stats{display:flex;gap:10px;margin:12px 0 0}.oeg .stats div{flex:1;background:#fff;border:1.5px solid rgba(41,41,41,.12);border-radius:12px;padding:10px;text-align:center;font-size:12px;color:#6E6B64}.oeg .stats b{display:block;font:800 20px Inter,sans-serif;color:#292929}" +
    "@media (prefers-reduced-motion:reduce){.oeg *{animation:none!important;transition:none!important}}";

  /* ---------------- state ---------------- */
  var root, bodyEl, progEl, xpEl, comboEl;
  var xp = 0, combo = 0, best = 0, round = 0, ROUNDS = 5;
  var score = { read: 0, feat: 0, verb: 0, gram: 0, comp: 0 };
  var timers = [];
  function clearTimers() { timers.forEach(function (t) { clearTimeout(t); clearInterval(t); }); timers = []; }

  function hit(ok) {
    if (ok) {
      combo++; best = Math.max(best, combo);
      var mult = combo >= 3 ? 2 : 1, gain = 10 * mult; xp += gain; buzz(15);
      xpEl.textContent = xp + ' XP'; xpEl.classList.remove('pop'); void xpEl.offsetWidth; xpEl.classList.add('pop');
      if (combo >= 3) { comboEl.textContent = '🔥' + combo; comboEl.title = combo + ' in a row: double XP'; comboEl.classList.add('on'); }
    } else { combo = 0; comboEl.classList.remove('on'); buzz([30, 40, 30]); }
  }
  function progress(frac) { progEl.style.width = Math.round(((round + (frac || 0)) / ROUNDS) * 100) + '%'; }
  function screen(html) { clearTimers(); bodyEl.scrollTop = 0; var w = h('div', 'in', html); bodyEl.innerHTML = ''; bodyEl.appendChild(w); return w; }
  function q(w, s) { return w.querySelector(s); }

  /* ---------------- shell ---------------- */
  function build() {
    var st = document.createElement('style'); st.id = 'warmup-css'; st.textContent = css + 'body:has(#warmup) .oe-cq,body:has(#warmup) #tourhint{display:none!important}'; document.head.appendChild(st);
    root = h('div', 'oeg'); root.id = 'warmup'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Task 1 skills game');
    root.innerHTML = '<div class="bar"><button type="button" class="x" data-skip>' + (DEMAND ? 'Close' : 'Skip') + '</button><div class="prog" aria-hidden="true"><i></i></div><div class="combo" aria-hidden="true"></div><div class="xp" aria-live="polite">0 XP</div></div><div class="body"></div>';
    document.body.appendChild(root);
    document.documentElement.style.overflow = 'hidden';
    bodyEl = q(root, '.body'); progEl = q(root, '.prog i'); xpEl = q(root, '.xp'); comboEl = q(root, '.combo');
    q(root, '[data-skip]').onclick = function () { finish({ skip: 1, round: round + 1 }, DEMAND ? null : 'c1-s1'); };
    if (window.OE_GAME_NO_INTRO) { round = 0; xp = 0; combo = 0; best = 0; score = { read: 0, feat: 0, verb: 0, gram: 0, comp: 0 }; drawRound(true); } else intro();
  }

  function intro() {
    round = 0; xp = 0; combo = 0; best = 0; score = { read: 0, feat: 0, verb: 0, gram: 0, comp: 0 }; xpEl.textContent = '0 XP'; comboEl.classList.remove('on'); progress(0);
    var w = screen('<div class="tag">Before you start</div><h1>How strong is <em>your</em> Task 1?</h1><p class="lede">Five quick games, about four minutes. No typing. At the end you get your Task 1 profile and the chapter to focus on.</p>' +
      '<ul class="games">' +
      '<li><span class="ic">✏️</span><span><b>Draw the line</b><small>Turn words into a graph</small></span></li>' +
      '<li><span class="ic">👉</span><span><b>In or out?</b><small>Swipe the sentences that belong in your answer</small></span></li>' +
      '<li><span class="ic">⏱️</span><span><b>Shape match</b><small>30 seconds, as many as you can</small></span></li>' +
      '<li><span class="ic">🔍</span><span><b>Tap the mistake</b><small>Find the wrong word</small></span></li>' +
      '<li><span class="ic">⚖️</span><span><b>True or false</b><small>Check the graph, fast</small></span></li></ul>' +
      '<div class="push"><button type="button" class="btn or" data-go1>Let’s play →</button></div>');
    q(w, '[data-go1]').onclick = function () { drawRound(true); };
  }

  /* ---------------- round 1: draw the line ---------------- */
  var PRAC_DRAW = { x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], target: [20, 28, 36, 44, 52, 60], title: 'Cups of coffee sold per day (hundreds)', unit: '' };
  function drawRound(practice) {
    round = 0; progress(0);
    var W = 360, H = 230, L = 36, R = 12, T = 22, B = 30, PW = W - L - R, PH = H - T - B, STEPS = 100, ymax = 80;
    var D = practice ? PRAC_DRAW : { x: NEWS.x, target: NEWS.online, given: NEWS.print, title: '% of adults who read the news online and in print', unit: '%' };
    var w = screen('<div class="tag">Game 1 of 5 · Draw the line' + (practice ? '<span class="prac">Practice</span>' : '') + '</div><h1>Can you <em>draw</em> it?</h1>' +
      (practice && window.OE_GAME_NO_INTRO ? '<p class="lede" style="margin:-4px 0 10px">Five quick games, no typing. At the end you get your Task 1 profile.</p>' : '') + (practice ? '<div class="brief">Coffee sales <b>started at 20 in January</b> and <b>rose steadily to 60 by June</b>.</div><p class="tip">Put your finger on the orange dot and draw to the right ➝</p>'
        : '<div class="brief">Online news reading <b>started at 18% in 2004</b>, rose steadily, <b>overtook print between 2012 and 2016</b> and <b>reached 74% by 2024</b>.</div>') +
      '<svg class="ch" viewBox="0 0 360 230" aria-label="Draw the line from left to right"></svg>' +
      (practice ? '' : '<div class="lg"><span><i style="border-color:#292929;border-top-style:dashed"></i>Print (given)</span><span><i style="border-color:#F88B48"></i>Online (you draw)</span></div>') +
      '<div class="fb" data-fb></div><div class="push"><button type="button" class="btn" data-check disabled>Draw from left to right</button></div>');
    var svg = q(w, 'svg'), NSv = 'http://www.w3.org/2000/svg';
    function el(n, a) { var e = document.createElementNS(NSv, n); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
    var xp_ = function (i) { return L + PW * i / 5; }, yp = function (v) { return T + PH * (1 - v / ymax); };
    el('text', { x: L, y: 12, 'class': 'ttl' }).textContent = D.title;
    for (var v = 0; v <= ymax; v += 20) { el('line', { x1: L, x2: W - R, y1: yp(v), y2: yp(v), stroke: '#292929', 'stroke-opacity': v ? 0.1 : 0.5 }); el('text', { x: L - 5, y: yp(v) + 3.5, 'text-anchor': 'end', 'class': 'gt' }).textContent = v + D.unit; }
    D.x.forEach(function (t, i) { el('text', { x: xp_(i), y: H - B + 15, 'text-anchor': 'middle', 'class': 'gt' }).textContent = t; });
    if (D.given) el('polyline', { points: D.given.map(function (v, i) { return xp_(i) + ',' + yp(v); }).join(' '), fill: 'none', stroke: '#292929', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' });
    var path = el('path', { fill: 'none', stroke: '#F88B48', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    el('circle', { cx: xp_(0), cy: yp(D.target[0]), r: 6, fill: '#F88B48', stroke: '#fff', 'stroke-width': 2 });
    var drawn = []; for (var k = 0; k <= STEPS; k++) drawn.push(null); drawn[0] = D.target[0];
    var drawing = false, done = false, btn = q(w, '[data-check]');
    function valAt(vals, t) { var f = t * (vals.length - 1), i = Math.min(vals.length - 2, Math.floor(f)); return vals[i] + (vals[i + 1] - vals[i]) * (f - i); }
    function move(e) {
      var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var c = p.matrixTransform(svg.getScreenCTM().inverse());
      var k = Math.round((c.x - L) / PW * STEPS); if (k < 1) return; k = Math.min(STEPS, k);
      var val = Math.max(0, Math.min(ymax, (1 - (c.y - T) / PH) * ymax)), last = k - 1; while (last > 0 && drawn[last] === null) last--;
      for (var j = last + 1; j <= k; j++) drawn[j] = drawn[last] + (val - drawn[last]) * (j - last) / (k - last);
      var d = '', pen = false; for (var m = 0; m <= STEPS; m++) { if (drawn[m] === null) { pen = false; continue; } d += (pen ? 'L' : 'M') + (L + PW * m / STEPS).toFixed(1) + ',' + yp(drawn[m]).toFixed(1); pen = true; }
      path.setAttribute('d', d);
      var full = drawn.every(function (x) { return x !== null; }); btn.disabled = !full; btn.textContent = full ? 'Check my line' : 'Keep going to ' + D.x[D.x.length - 1];
    }
    svg.addEventListener('pointerdown', function (e) { if (done) return; drawing = true; try { svg.setPointerCapture(e.pointerId); } catch (x) {} move(e); e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (drawing && !done) move(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { svg.addEventListener(n, function () { drawing = false; }); });
    btn.onclick = function () {
      if (done) { if (practice) drawRound(false); else featRound(); return; }
      done = true;
      if (practice) {
        el('polyline', { points: D.target.map(function (v, i) { return xp_(i) + ',' + yp(v); }).join(' '), fill: 'none', stroke: '#2B6E43', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
        var e2 = 0; for (var k2 = 0; k2 <= STEPS; k2++) e2 += Math.abs(drawn[k2] - valAt(D.target, k2 / STEPS)); e2 /= STEPS + 1;
        var f2 = q(w, '[data-fb]'); f2.className = 'fb ok'; f2.innerHTML = '<b>' + Math.max(0, Math.round(100 - e2 / ymax * 320)) + '% match.</b> The green line is the real one. That’s all there is to it.';
        btn.textContent = 'Now the real one →'; btn.className = 'btn or'; return;
      }
      el('polyline', { points: NEWS.online.map(function (v, i) { return xp_(i) + ',' + yp(v); }).join(' '), fill: 'none', stroke: '#2B6E43', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
      var err = 0; for (var k = 0; k <= STEPS; k++) err += Math.abs(drawn[k] - valAt(NEWS.online, k / STEPS)); err /= STEPS + 1;
      var pct = Math.max(0, Math.round(100 - err / ymax * 320));
      var cx = null; for (k = 0; k <= STEPS; k++) { if (drawn[k] > valAt(NEWS.print, k / STEPS)) { cx = k / STEPS * 5; break; } }
      var crossOk = cx !== null && cx >= 1.85 && cx <= 3.15, endOk = Math.abs(drawn[STEPS] - 74) <= 7;
      var pts = (pct >= 60 ? 1 : 0) + (crossOk ? 1 : 0) + (endOk ? 1 : 0);
      score.read = pts / 3;
      [pct >= 60, crossOk, endOk].forEach(function (x) { hit(x); });
      var fb = q(w, '[data-fb]'); fb.className = 'fb ' + (pts >= 2 ? 'ok' : 'bad');
      fb.innerHTML = '<b>' + pct + '% match.</b> ' + (crossOk ? 'Crossover ✓ ' : 'Crossover ✗ (between 2012 and 2016) ') + (endOk ? '· Ending ✓' : '· Ending ✗ (74%)') + '<br><small>Start, crossover, end: the same three things an examiner looks for.</small>';
      btn.textContent = 'Next game →'; btn.className = 'btn or'; progress(1);
    };
  }

  /* ---------------- round 2: report it or skip it ---------------- */
  function featRound() {
    round = 1; progress(0);
    var keep = pick(CARDS.filter(function (c) { return c.keep; }), 3), skip = pick(CARDS.filter(function (c) { return !c.keep; }), 3);
    var deck = [{ t: 'Online reading rose over the period.', keep: 1, practice: 1, why: 'The main trend always goes in. Now the real ones.' }].concat(shuffle(keep.concat(skip))), i = 0, right = 0, busy = false, REAL = deck.length - 1;
    var w = screen('<div class="tag">Game 2 of 5 · In or out?</div><h1>Would you put this in your <em>Task 1</em> answer?</h1><p class="lede">Swipe right to put it in, left to leave it out. Or tap the buttons.</p>' +
      '<div class="card" data-card><span class="cnt" data-cnt></span><span data-t></span></div><p class="tip" data-tip></p>' +
      '<div class="two"><button type="button" class="btn no" data-ans="0">✗ Leave it out</button><button type="button" class="btn yes" data-ans="1">✓ Put it in</button></div>' +
      '<div class="fb" data-fb></div>');
    var card = q(w, '[data-card]'), fb = q(w, '[data-fb]');
    function show() { card.style.transition = 'none'; card.style.transform = ''; card.style.opacity = 1; card.className = 'card'; q(w, '[data-t]').textContent = deck[i].t; q(w, '[data-cnt]').innerHTML = deck[i].practice ? '<span class="prac" style="margin:0">Practice</span>' : i + ' / ' + REAL; q(w, '[data-tip]').textContent = deck[i].practice ? 'This one belongs in. Swipe it right ➝' : ''; }
    function answer(a) {
      if (busy) return; busy = true;
      var c = deck[i], ok = (a === 1) === !!c.keep; if (!c.practice) { if (ok) right++; hit(ok); }
      fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.innerHTML = '<b>' + (ok ? 'Yes! ' : 'Not quite. ') + '</b>' + c.why;
      card.style.transition = 'transform .3s ease, opacity .3s ease'; card.style.transform = 'translateX(' + (a ? 120 : -120) + '%) rotate(' + (a ? 12 : -12) + 'deg)'; card.style.opacity = 0;
      progress(i / REAL);
      timers.push(setTimeout(function () { i++; busy = false; if (i < deck.length) show(); else { score.feat = right / REAL; verbRound(); } }, c.practice ? 1500 : ok ? 900 : 1700));
    }
    [].forEach.call(w.querySelectorAll('[data-ans]'), function (b) { b.onclick = function () { answer(+b.dataset.ans); }; });
    var sx = null, dx = 0;
    card.addEventListener('pointerdown', function (e) { if (busy) return; sx = e.clientX; dx = 0; card.style.transition = 'none'; try { card.setPointerCapture(e.pointerId); } catch (x) {} });
    card.addEventListener('pointermove', function (e) { if (sx === null) return; dx = e.clientX - sx; card.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 20 + 'deg)'; });
    function up() { if (sx === null) return; sx = null; if (Math.abs(dx) > 70) answer(dx > 0 ? 1 : 0); else { card.style.transition = 'transform .2s'; card.style.transform = ''; } }
    card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
    show();
  }

  /* ---------------- round 3: shape match (30 seconds) ---------------- */
  function verbRound() {
    round = 2; progress(0);
    var w = screen('<div class="tag">Game 3 of 5 · Shape match</div><h1>Which verb <em>fits</em> the line?</h1><p class="lede">30 seconds. As many as you can.</p>' +
      '<div data-pr><div class="shape"><span class="prac" style="margin:0 0 6px">Practice</span><svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-label="A line shape"></svg></div><div class="opts"></div><p class="tip">No clock yet. Tap the verb that matches.</p><div class="fb" data-pfb></div></div>' +
      '<div class="push" data-ready hidden><button type="button" class="btn or" data-startt>Start the clock ⏱️</button></div>' +
      '<div data-game hidden><div class="timer"><i></i></div><div class="shape"><svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-label="A line shape"></svg></div><div class="opts"></div><div class="fb" data-fb></div></div>');
    var left = 30, seen = 0, right = 0, order = shuffle(SHAPES), n = 0, locked = false;
    function shapePts(s) { return s.p.map(function (p) { return (10 + p[0] * 2.8) + ',' + (112 - p[1] * 1.04); }).join(' '); }
    (function practice() {
      var s = SHAPES[0], pr = q(w, '[data-pr]');
      q(pr, 'svg').innerHTML = '<line x1="0" y1="118" x2="300" y2="118" stroke="#ccc"/><polyline fill="none" stroke="#F88B48" stroke-width="5" stroke-linecap="round" points="' + shapePts(s) + '"/>';
      var box = q(pr, '.opts'), done_ = false;
      shuffle([s, SHAPES[2], SHAPES[5], SHAPES[7]]).forEach(function (o) {
        var b = h('button', 'opt', o.v); b.type = 'button';
        b.onclick = function () {
          if (done_) return; done_ = true; var ok = o === s; b.classList.add(ok ? 'ok' : 'bad');
          if (!ok) [].forEach.call(box.children, function (c) { if (c.textContent === s.v) c.classList.add('ok'); });
          var f = q(pr, '[data-pfb]'); f.className = 'fb ' + (ok ? 'ok' : 'bad'); f.innerHTML = (ok ? '<b>Yes!</b> ' : 'That line <b>rose steadily</b>. ') + 'Now do as many as you can in 30 seconds.';
          q(w, '[data-ready]').hidden = false;
        };
        box.appendChild(b);
      });
    })();
    q(w, '[data-startt]').onclick = function () {
      q(w, '[data-ready]').hidden = true; q(w, '[data-pr]').hidden = true; q(w, '[data-game]').hidden = false; next();
      var bar = q(q(w, '[data-game]'), '.timer i');
      timers.push(setInterval(function () { left--; bar.style.width = (left / 30 * 100) + '%'; progress(1 - left / 30); if (left <= 0) end(); }, 1000));
    };
    function next() {
      var G = q(w, '[data-game]'), fb0 = q(G, '[data-fb]'); fb0.className = 'fb'; fb0.innerHTML = '';
      locked = false; var s = order[n % order.length]; n++;
      q(G, 'svg').innerHTML = '<line x1="0" y1="118" x2="300" y2="118" stroke="#ccc"/><polyline fill="none" stroke="#F88B48" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" points="' +
        shapePts(s) + '"/>';
      var opts = shuffle([s].concat(pick(SHAPES.filter(function (x) { return x !== s; }), 3)));
      var box = q(G, '.opts'); box.innerHTML = '';
      opts.forEach(function (o) {
        var b = h('button', 'opt', o.v); b.type = 'button';
        b.onclick = function () {
          if (locked) return; locked = true; seen++; var ok = o === s; if (ok) right++; hit(ok);
          b.classList.add(ok ? 'ok' : 'bad');
          if (!ok) [].forEach.call(box.children, function (c) { if (c.textContent === s.v) c.classList.add('ok'); });
          var fb = q(G, '[data-fb]'); fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.innerHTML = ok ? '<b>Yes!</b>' : 'That line <b>' + s.v + '</b>.';
          timers.push(setTimeout(function () { if (left > 0) next(); }, ok ? 450 : 1200));
        };
        box.appendChild(b);
      });
    }
    function end() {
      clearTimers(); locked = true;
      score.verb = seen ? Math.min(1, right / Math.max(seen, 6)) : 0;
      var w2 = screen('<div class="tag">Game 3 of 5 · Time!</div><div class="big">' + right + '</div><div class="hand">verbs matched' + (seen ? ' out of ' + seen : '') + '</div>' +
        '<p class="lede" style="margin-top:12px">Precise verbs like <b>plateaued</b>, <b>surged</b> and <b>fluctuated</b> are what lift your vocabulary score. Chapter 2 is all about them.</p><div class="push"><button type="button" class="btn or" data-n>Next game →</button></div>');
      q(w2, '[data-n]').onclick = gramRound;
    }
  }

  /* ---------------- round 4: tap the mistake ---------------- */
  function gramRound() {
    round = 3; progress(0);
    var set_ = [{ s: 'Sales rised in March.', w: 1, fix: 'rose', why: 'Now the real ones.', practice: 1 }].concat(shuffle(pick(MISTAKES.filter(function (m) { return m.art; }), 2).concat(pick(MISTAKES.filter(function (m) { return !m.art; }), 2)))), i = 0, right = 0, REAL = set_.length - 1;
    var w = screen('<div class="tag">Game 4 of 5 · Tap the mistake</div><h1>Find the <em>wrong</em> word</h1><p class="lede">Each sentence has one grammar mistake. Tap the word that’s wrong.</p>' +
      '<div class="sent" data-s></div><p class="tip" data-tip></p><div class="fb" data-fb></div><div class="push"><button type="button" class="btn or" data-n hidden>Next →</button></div>');
    var fb = q(w, '[data-fb]'), nb = q(w, '[data-n]');
    function show() {
      var m = set_[i], box = q(w, '[data-s]'); box.innerHTML = m.practice ? '<span class="prac" style="margin:0 0 6px;display:table;margin:0 auto 6px">Practice</span>' : ''; fb.className = 'fb'; fb.innerHTML = ''; nb.hidden = true; q(w, '[data-tip]').textContent = m.practice ? 'Tap the word that’s wrong' : '';
      m.s.split(' ').forEach(function (word, k) {
        var b = h('button', 'w', word); b.type = 'button';
        b.onclick = function () {
          var ok = k === m.w; if (!m.practice) { if (ok) right++; hit(ok); }
          [].forEach.call(box.querySelectorAll('.w'), function (c, j) { c.disabled = true; if (j === m.w) c.classList.add('ok'); });
          if (!ok) { b.classList.add('bad'); box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); }
          fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.innerHTML = '<b>' + (ok ? 'Got it! ' : 'It was “' + m.s.split(' ')[m.w].replace(/[.]$/, '') + '”. ') + '</b>' + (m.fix === 'no article' ? 'Delete it. ' : 'Use <b>' + m.fix + '</b>. ') + m.why;
          progress(i / REAL); nb.hidden = false; nb.textContent = m.practice ? 'Now the real ones →' : i < set_.length - 1 ? 'Next →' : 'Last game →';
        };
        box.appendChild(b); box.appendChild(document.createTextNode(' '));
      });
    }
    nb.onclick = function () { i++; if (i < set_.length) show(); else { score.gram = right / REAL; compRound(); } };
    show();
  }

  /* ---------------- round 5: true or false ---------------- */
  function compRound() {
    round = 4; progress(0);
    var set_ = [{ s: 'Online reading was 74% in 2024.', a: 1, why: 'Check the last green point: 74. Now the real ones.', practice: 1 }].concat(pick(FACTS, 5)), i = 0, right = 0, busy = false, REAL = set_.length - 1;
    var W = 360, H = 170, L = 34, R = 10, T = 10, B = 24, PW = W - L - R, PH = H - T - B, yp = function (v) { return T + PH * (1 - v / 80); }, xp_ = function (i) { return L + PW * i / 5; };
    var grid = ''; for (var v = 0; v <= 80; v += 20) grid += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + yp(v) + '" y2="' + yp(v) + '" stroke="#292929" stroke-opacity="' + (v ? 0.1 : 0.5) + '"/><text class="gt" x="' + (L - 4) + '" y="' + (yp(v) + 3.5) + '" text-anchor="end">' + v + '%</text>';
    NEWS.x.forEach(function (t, k) { grid += '<text class="gt" x="' + xp_(k) + '" y="' + (H - 8) + '" text-anchor="middle">' + t + '</text>'; });
    var line = function (vals, col, dash) { return '<polyline fill="none" stroke="' + col + '" stroke-width="3" ' + (dash ? 'stroke-dasharray="6 5"' : '') + ' points="' + vals.map(function (v, k) { return xp_(k) + ',' + yp(v); }).join(' ') + '"/>' + vals.map(function (v, k) { return '<circle cx="' + xp_(k) + '" cy="' + yp(v) + '" r="3" fill="' + col + '"/><text class="gt" x="' + xp_(k) + '" y="' + (yp(v) - 6) + '" text-anchor="middle">' + v + '</text>'; }).join(''); };
    var w = screen('<div class="tag">Game 5 of 5 · True or false</div><h1>Check the <em>graph</em></h1>' +
      '<svg class="ch" viewBox="0 0 360 170" aria-label="Online and print news reading, 2004 to 2024">' + grid + line(NEWS.print, '#292929', 1) + line(NEWS.online, '#2B6E43') + '</svg>' +
      '<div class="lg"><span><i style="border-color:#2B6E43"></i>Online</span><span><i style="border-color:#292929;border-top-style:dashed"></i>Print</span></div>' +
      '<div class="card" data-card style="min-height:110px;font-size:19px"><span class="cnt" data-cnt></span><span data-t></span></div>' +
      '<p class="tip" data-tip></p><div class="two"><button type="button" class="btn no" data-ans="0">False</button><button type="button" class="btn yes" data-ans="1">True</button></div><div class="fb" data-fb></div>');
    var fb = q(w, '[data-fb]'), card = q(w, '[data-card]');
    function show() { card.className = 'card'; q(w, '[data-t]').textContent = set_[i].s; q(w, '[data-cnt]').innerHTML = set_[i].practice ? '<span class="prac" style="margin:0">Practice</span>' : i + ' / ' + REAL; q(w, '[data-tip]').textContent = set_[i].practice ? 'Look at the graph, then tap True or False' : ''; }
    [].forEach.call(w.querySelectorAll('[data-ans]'), function (b) {
      b.onclick = function () {
        if (busy) return; busy = true; var f = set_[i], ok = +b.dataset.ans === f.a; if (!f.practice) { if (ok) right++; hit(ok); }
        card.classList.add(ok ? 'pop' : 'shake'); fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.innerHTML = '<b>' + (f.a ? 'True. ' : 'False. ') + '</b>' + f.why;
        progress(i / REAL);
        timers.push(setTimeout(function () { i++; busy = false; if (i < set_.length) show(); else { score.comp = right / REAL; results(); } }, f.practice ? 1700 : ok ? 1000 : 1800));
      };
    });
    show();
  }

  /* ---------------- results: Task 1 profile ---------------- */
  function results() {
    round = 5; progress(0);
    var vals = SKILLS.map(function (s) { return score[s.k]; }), avg = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
    var total = Math.round(avg * 12), weakest = SKILLS.slice().sort(function (a, b) { return score[a.k] - score[b.k]; })[0];
    var strong = SKILLS.filter(function (s) { return score[s.k] >= 0.75; }).length;
    try { var mine = { total: total, score: Object.assign({}, score), date: Date.now(), game: 1, xp: xp, best: best }; localStorage.setItem(DIAG_KEY, JSON.stringify(mine)); localStorage.setItem(DIAG_KEY + '-latest', JSON.stringify(mine)); } catch (e) {}
    try { if (window.gtag) gtag('event', 'game_done', { total: total, xp: xp, focus: weakest.k }); } catch (e) {}
    var rows = SKILLS.map(function (s) { var v = Math.round(score[s.k] * 100), col = v >= 75 ? '#2B6E43' : v >= 50 ? '#F88B48' : '#A84A12';
      return '<div class="sk"><span class="lab"><b>' + s.n + '</b><small>' + (v >= 75 ? 'Strong' : v >= 50 ? 'Getting there' : 'Work on this') + '</small></span><div class="meter"><i style="width:0;background:' + col + '" data-w="' + Math.max(4, v) + '"></i></div></div>'; }).join('');
    var w = screen('<div class="tag">Your Task 1 profile</div><h1>' + (strong >= 4 ? 'You’ve got a <em>strong</em> base.' : strong >= 2 ? 'A <em>good</em> start.' : 'Lots to <em>gain</em> here.') + '</h1>' +
      '<div class="stats"><div><b>' + strong + ' / 5</b>skills strong</div><div><b>' + xp + '</b>XP</div><div><b>' + best + '</b>best streak</div></div>' +
      '<div class="prof">' + rows + '</div>' +
      '<div class="focus">Your focus: <b>' + weakest.n.toLowerCase() + '</b>, in Chapter ' + weakest.ch + '. ' + (DEMAND && weakest.ch === 1 ? 'Have another look at it before you move on.' : 'Work through the course in order, and give that chapter extra time.') + ' You can play again at the end of the course to see how far you’ve come.</div>' +
      '<div class="push"><button type="button" class="btn or" data-start>' + (DEMAND ? 'Start Chapter 2 →' : 'Start Chapter 1 →') + '</button>' +
      (weakest.ch > (DEMAND ? 2 : 1) ? '<button type="button" class="link" data-jump>Jump to Chapter ' + weakest.ch + ' instead</button>' : '') +
      '<div class="two" style="margin-top:6px"><button type="button" class="link" data-again>Play again</button><button type="button" class="link" data-share>Share my profile</button></div></div>');
    progEl.style.width = '100%';
    timers.push(setTimeout(function () { [].forEach.call(w.querySelectorAll('.meter i'), function (m) { m.style.width = m.dataset.w + '%'; }); }, 60));
    var state = { done: 1, total: total, xp: xp, best: best, focus: weakest.k };
    q(w, '[data-start]').onclick = function () { finish(state, DEMAND ? 'c2-open' : 'c1-s1'); };
    if (q(w, '[data-jump]')) q(w, '[data-jump]').onclick = function () { finish(state, weakest.go); };
    q(w, '[data-again]').onclick = intro;
    q(w, '[data-share]').onclick = function () {
      var text = 'My IELTS Task 1 profile: ' + strong + '/5 skills strong, best streak ' + best + '. Try the free Mastering Line Graphs game from Orange English: https://learn.orangeenglish.nl/free-course/';
      if (navigator.share) navigator.share({ text: text }).catch(function () {});
      else { try { navigator.clipboard.writeText(text); this.textContent = 'Copied!'; } catch (e) {} }
    };
  }

  function finish(val, goId) {
    clearTimers(); set('game', val);
    root.remove(); var st = document.getElementById('warmup-css'); if (st) st.remove();
    document.documentElement.style.overflow = '';
    try { if (window.gtag && val.skip) gtag('event', 'game_skip', { round: val.round }); } catch (e) {}
    if (goId) { var a = document.createElement('a'); a.href = '#'; a.setAttribute('data-go', goId); if (goId === 'c1-s1') a.setAttribute('data-side', 'right'); a.hidden = true; document.body.appendChild(a); a.click(); a.remove(); }
  }

  window.oePlayGame = function () { DEMAND = true; if (!document.getElementById('warmup')) build(); };
  document.addEventListener('click', function (e) { if (e.target.closest('[data-playgame]')) { e.preventDefault(); window.oePlayGame(); } });
  if (DEMAND) { /* opens from the end of Chapter 1 */ } else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
