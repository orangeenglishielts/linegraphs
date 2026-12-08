/* ==========================================================================
   "Can you draw this graph?" warm-up (added 8 Dec 2026)
   Shown once, before Chapter 1, to students who haven't answered anything yet.
   Students read a description and draw the missing line, then see the real one.
   Saves oe-linebook-v1-warmup = {done:1,scores:[..]} or {skip:1}; progress-sync
   carries it across devices like every other oe-linebook-v1-* key.
   ========================================================================== */
(function () {
  var NS = 'oe-linebook-v1-';
  function get(k) { try { return JSON.parse(localStorage.getItem(NS + k)); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} }

  function shouldShow() {
    if (/[?&]warmup=1/.test(location.search)) return true;          // for testing
    if (get('warmup')) return false;
    var res = get('results'); if (res && Object.keys(res).length) return false;
    var pos = get('pos'); if (pos && pos.s > 0) return false;
    return true;
  }
  if (!shouldShow()) return;
  window.oeWarmupShown = true;

  var css = "@font-face{font-family:'OE Caveat';src:url(cert/Caveat.woff2) format('woff2');font-weight:600;font-display:swap}" +
  "#warmup{position:fixed;inset:0;z-index:50;overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--page,#FBF9F4);" +
  "background-image:radial-gradient(rgba(41,41,41,.07) 1px,transparent 1.2px);background-size:14px 14px;color:var(--dark,#292929);font-family:var(--ui,Inter,system-ui,sans-serif)}" +
  "#warmup *{box-sizing:border-box}#warmup [hidden]{display:none!important}" +
  "#warmup .wu{max-width:460px;margin:0 auto;padding:22px 20px 150px}" +
  "#warmup .top{display:flex;justify-content:space-between;align-items:center;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--orange-ink,#A84A12)}" +
  "#warmup .skip{background:none;border:0;font:500 13px var(--ui,Inter);color:var(--soft,#6E6B64);text-decoration:underline;cursor:pointer;letter-spacing:0;text-transform:none;padding:8px 0}" +
  "#warmup h1{font-family:var(--head,Fraunces,serif);font-weight:700;font-size:30px;line-height:1.08;margin:12px 0 6px}" +
  "#warmup h1 em{font-style:italic;font-weight:400;color:var(--orange-ink,#A84A12)}" +
  "#warmup .lede{font-size:15px;color:var(--mid,#55534E);line-height:1.45;margin:0}" +
  "#warmup .brief{margin:18px 0 6px;border-left:4px solid var(--orange,#F88B48);padding:4px 0 4px 14px}" +
  "#warmup .who{font-family:'OE Caveat',cursive;font-size:23px;color:var(--orange-ink,#A84A12);line-height:1}" +
  "#warmup .brief p{font-family:var(--head,Fraunces,serif);font-size:18px;line-height:1.38;margin:4px 0 0}" +
  "#warmup .brief b{background:linear-gradient(transparent 62%,rgba(248,139,72,.35) 62%)}" +
  "#warmup .cw{position:relative;margin-top:10px}#warmup svg.wc{display:block;width:100%;height:auto;touch-action:none;user-select:none;-webkit-user-select:none}" +
  "#warmup .gt{font-size:10px;fill:#6E6B64}#warmup .ttl{font-size:10.5px;font-weight:600;fill:#292929}" +
  "#warmup .hint{position:absolute;pointer-events:none;font-family:'OE Caveat',cursive;font-size:24px;color:#A84A12;transition:opacity .3s;white-space:nowrap}" +
  "#warmup .hint svg{width:46px;height:30px;display:inline-block;vertical-align:middle}" +
  "#warmup .lg{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:12px;color:#55534E;margin:4px 0 0 4px}" +
  "#warmup .lg i{display:inline-block;width:20px;border-top:3px solid;vertical-align:middle;margin-right:6px}" +
  "#warmup .wb{display:block;width:100%;margin-top:16px;border:0;border-radius:8px;padding:15px 18px;font:700 16px var(--ui,Inter);cursor:pointer;background:#292929;color:#fff}" +
  "#warmup .wb[disabled]{opacity:.28;cursor:default}#warmup .wb.or{background:var(--orange,#F88B48);color:#292929}" +
  "#warmup .wl{display:block;margin:12px auto 0;background:none;border:0;font:500 14px var(--ui,Inter);color:#6E6B64;text-decoration:underline;cursor:pointer;padding:6px}" +
  "#warmup .res{margin-top:16px;animation:wuup .45s ease both}@keyframes wuup{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}" +
  "#warmup .sc{display:flex;align-items:baseline;gap:10px}#warmup .big{font-family:var(--head,Fraunces,serif);font-size:40px;font-weight:700;line-height:1}" +
  "#warmup .lbl{font-family:'OE Caveat',cursive;font-size:26px;color:#A84A12}" +
  "#warmup ul{list-style:none;margin:10px 0 0;padding:0;border-top:1px solid rgba(41,41,41,.12)}" +
  "#warmup li{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid rgba(41,41,41,.12);font-size:14.5px;line-height:1.4}" +
  "#warmup .m{flex:0 0 22px;height:22px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:13px;color:#fff}" +
  "#warmup .ok{background:#2B6E43}#warmup .no{background:#A84A12}" +
  "#warmup .lesson{margin:14px 0 0;font-size:14.5px;line-height:1.5}" +
  "#warmup .end p{font-size:15.5px;line-height:1.5;margin:0 0 10px}" +
  "#warmup .flip{display:flex;align-items:center;gap:10px;margin:18px 0 12px;font-family:'OE Caveat',cursive;font-size:23px;color:#A84A12}" +
  "#warmup .flip div{flex:1;font:13px/1.35 var(--ui,Inter);color:#292929;border:1.5px solid #292929;padding:10px;background:#fff}" +
  "@media (min-width:900px){#warmup .wu{padding-top:48px}}" +
  "@media (prefers-reduced-motion:reduce){#warmup *{animation:none!important;transition:none!important}}";

  var ROUNDS = [
    { who: 'The report says…',
      desc: 'Online news reading <b>started at 18% in 2004</b>. It rose steadily, <b>overtook print between 2012 and 2016</b>, and <b>reached 74% by 2024</b>.',
      title: '% of adults who read the news online and in print',
      x: ['2004', '2008', '2012', '2016', '2020', '2024'], ymax: 80, ystep: 20, pct: true,
      given: { name: 'Print', short: 'print', vals: [64, 60, 52, 41, 30, 26] },
      target: { name: 'Online', vals: [18, 30, 45, 58, 70, 74] },
      cross: [2, 3], crossTxt: 'between 2012 and 2016',
      lesson: 'The examiner’s three questions: <b>Where does it start? Where do the lines cross? Where does it end?</b> Those points are the “key features” you’ll report in Task 1.' },
    { who: 'Harder: watch the ending',
      desc: 'Streaming <b>started at just 2 hours a week in 2008</b>, climbed sharply, <b>overtook TV between 2016 and 2020</b>, then <b>levelled off at about 16 hours</b>.',
      title: 'Hours per week spent watching TV and streaming (ages 16–24)',
      x: ['2008', '2012', '2016', '2020', '2024'], ymax: 20, ystep: 5, pct: false,
      given: { name: 'Watching TV', short: 'TV', vals: [19, 17, 13, 10, 8] },
      target: { name: 'Streaming', vals: [2, 5, 9, 15, 16] },
      cross: [2, 3], crossTxt: 'between 2016 and 2020', levels: true,
      lesson: '“Levelled off” is a whole story in two words. Choosing the right verb (<b>rose, climbed sharply, levelled off</b>) is what Chapter 2 is about.' }
  ];

  var W = 360, H = 250, L = 40, R = 14, T = 22, B = 34, PW = W - L - R, PH = H - T - B, STEPS = 120;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var root, svg, r = 0, R0, drawn, drawing = false, revealed = false, started = false, scores = [];
  var u = function (v) { return R0.pct ? v + '%' : v + ' hours'; };
  var xp = function (i) { return L + PW * i / (R0.x.length - 1); };
  var yp = function (v) { return T + PH * (1 - v / R0.ymax); };
  var yv = function (y) { return Math.max(0, Math.min(R0.ymax, (1 - (y - T) / PH) * R0.ymax)); };
  var sx = function (k) { return L + PW * k / STEPS; };
  function valAt(vals, t) { var f = t * (vals.length - 1), i = Math.min(vals.length - 2, Math.floor(f)); return vals[i] + (vals[i + 1] - vals[i]) * (f - i); }
  function el(n, a, p) { var e = document.createElementNS(SVGNS, n); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
  function $(s) { return root.querySelector(s); }

  function build() {
    var st = document.createElement('style'); st.id = 'warmup-css'; st.textContent = css; document.head.appendChild(st);
    root = document.createElement('div'); root.id = 'warmup'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Warm-up: draw the graph');
    root.innerHTML =
      '<div class="wu"><div class="top"><span>Warm-up · <span data-n>1 of 2</span></span><button type="button" class="skip" data-skip>Skip</button></div>' +
      '<section data-game><h1>Can you <em>draw</em> this graph?</h1><p class="lede">No graph yet, just a description. Read it, then draw the missing line with your finger or mouse.</p>' +
      '<div class="brief"><div class="who" data-who></div><p data-desc></p></div>' +
      '<div class="cw"><svg class="wc" viewBox="0 0 360 250" aria-label="Graph to draw on"></svg><div class="hint" data-hint></div></div>' +
      '<div class="lg" data-lg></div>' +
      '<button type="button" class="wb" data-reveal disabled>Draw the whole line first</button>' +
      '<button type="button" class="wl" data-redo hidden>Clear and draw again</button>' +
      '<div class="res" data-res hidden><div class="sc"><span class="big" data-big></span><span class="lbl" data-lbl></span></div><ul data-checks></ul><p class="lesson" data-lesson></p><button type="button" class="wb or" data-next></button></div></section>' +
      '<section class="end" data-end hidden><h1>You just read <em>like an examiner.</em></h1>' +
      '<p>You turned a description into a graph, and you looked for the same things an examiner looks for: <b>where the line starts, where the lines cross and where it ends.</b></p>' +
      '<div class="flip"><div>words → graph<br><small>what you just did</small></div>⇄<div>graph → words<br><small>what Task 1 asks you to do</small></div></div>' +
      '<p>In Task 1 you do it the other way round. Chapter 1 shows you how, one short step at a time.</p>' +
      '<button type="button" class="wb or" data-start>Start Chapter 1 →</button></section></div>';
    document.body.appendChild(root);
    document.documentElement.style.overflow = 'hidden';
    svg = root.querySelector('svg.wc');
    $('[data-reveal]').onclick = reveal;
    $('[data-redo]').onclick = setup;
    $('[data-next]').onclick = function () {
      if (r < ROUNDS.length - 1) { r++; setup(); root.scrollTo(0, 0); }
      else { $('[data-game]').hidden = true; $('[data-end]').hidden = false; $('[data-n]').textContent = 'done'; $('[data-skip]').hidden = true; root.scrollTo(0, 0); $('[data-start]').focus(); }
    };
    $('[data-start]').onclick = function () { finish({ done: 1, scores: scores }, true); };
    $('[data-skip]').onclick = function () { finish({ skip: 1, round: r + 1 }, false); };
    var hit = null;
    svg.addEventListener('pointerdown', function (e) { if (revealed) return; drawing = true; try { svg.setPointerCapture(e.pointerId); } catch (x) {} move(e); e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (drawing) move(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { svg.addEventListener(n, function () { drawing = false; }); });
    addEventListener('resize', function () { if (!started) hintPos(); });
    setup();
  }

  function finish(val, toStep1) {
    set('warmup', val);
    root.remove(); var st = document.getElementById('warmup-css'); if (st) st.remove();
    document.documentElement.style.overflow = '';
    try { if (window.gtag) gtag('event', val.done ? 'warmup_done' : 'warmup_skip', { score1: scores[0], score2: scores[1] }); } catch (e) {}
    if (toStep1) { var b = document.querySelector('.spread [data-go="c1-s1"]'); if (b) b.click(); }
  }

  function setup() {
    R0 = ROUNDS[r]; revealed = false; started = false; drawn = []; for (var k = 0; k <= STEPS; k++) drawn.push(null); drawn[0] = R0.target.vals[0];
    $('[data-n]').textContent = (r + 1) + ' of ' + ROUNDS.length;
    $('[data-who]').textContent = R0.who; $('[data-desc]').innerHTML = R0.desc;
    $('[data-lg]').innerHTML = '<span><i style="border-color:#292929;border-top-style:dashed"></i>' + R0.given.name + ' (given)</span><span><i style="border-color:#F88B48"></i>' + R0.target.name + ' (you draw)</span>';
    $('[data-res]').hidden = true; $('[data-redo]').hidden = true;
    var b = $('[data-reveal]'); b.hidden = false; b.disabled = true; b.textContent = 'Draw the whole line first';
    svg.innerHTML = '';
    el('text', { x: L, y: 12, 'class': 'ttl' }).textContent = R0.title;
    for (var v = 0; v <= R0.ymax; v += R0.ystep) {
      el('line', { x1: L, x2: W - R, y1: yp(v), y2: yp(v), stroke: '#292929', 'stroke-opacity': v ? 0.1 : 0.5 });
      el('text', { x: L - 6, y: yp(v) + 3.5, 'text-anchor': 'end', 'class': 'gt' }).textContent = v + (R0.pct ? '%' : '');
    }
    R0.x.forEach(function (t, i) { el('text', { x: xp(i), y: H - B + 16, 'text-anchor': 'middle', 'class': 'gt' }).textContent = t; });
    if (!R0.pct) el('text', { x: 8, y: T + PH / 2, 'class': 'gt', transform: 'rotate(-90 8 ' + (T + PH / 2) + ')', 'text-anchor': 'middle' }).textContent = 'hours';
    el('polyline', { points: R0.given.vals.map(function (v, i) { return xp(i) + ',' + yp(v); }).join(' '), fill: 'none', stroke: '#292929', 'stroke-width': 2.5, 'stroke-dasharray': '6 5', 'stroke-linecap': 'round' });
    el('rect', { x: L, y: T, width: PW, height: PH, fill: '#F88B48', 'fill-opacity': 0.06 });
    el('path', { 'data-user': 1, fill: 'none', stroke: '#F88B48', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    el('circle', { cx: xp(0), cy: yp(drawn[0]), r: 6, fill: '#F88B48', stroke: '#fff', 'stroke-width': 2 });
    el('text', { x: xp(0) + 9, y: yp(drawn[0]) + 4, 'class': 'ttl', fill: '#A84A12' }).textContent = R0.pct ? drawn[0] + '%' : drawn[0];
    var h = $('[data-hint]'); h.style.opacity = 1;
    h.innerHTML = '<svg viewBox="0 0 46 30"><path d="M4 22 C 16 26, 30 20, 42 6" fill="none" stroke="#A84A12" stroke-width="2.2" stroke-linecap="round"/><path d="M34 6 L42 6 L41 14" fill="none" stroke="#A84A12" stroke-width="2.2" stroke-linecap="round"/></svg> draw from here';
    hintPos();
  }
  function hintPos() { var h = $('[data-hint]'), s = svg.getBoundingClientRect().width / W; if (!s) return; h.style.left = (xp(0) + 14) * s + 'px'; h.style.top = (yp(drawn[0]) + (drawn[0] > R0.ymax / 2 ? 14 : -48)) * s + 'px'; }

  function move(e) {
    if (revealed) return;
    var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var q = p.matrixTransform(svg.getScreenCTM().inverse());
    var k = Math.round((q.x - L) / PW * STEPS); if (k < 1) return; k = Math.min(STEPS, k);
    var v = yv(q.y), last = k - 1; while (last > 0 && drawn[last] === null) last--;
    for (var j = last + 1; j <= k; j++) drawn[j] = drawn[last] + (v - drawn[last]) * (j - last) / (k - last);
    if (!started) { started = true; $('[data-hint]').style.opacity = 0; $('[data-redo]').hidden = false; }
    render();
  }
  function render() {
    var d = '', pen = false;
    for (var k = 0; k <= STEPS; k++) { if (drawn[k] === null) { pen = false; continue; } d += (pen ? 'L' : 'M') + sx(k).toFixed(1) + ',' + yp(drawn[k]).toFixed(1); pen = true; }
    svg.querySelector('[data-user]').setAttribute('d', d);
    var done = drawn.every(function (v) { return v !== null; }), b = $('[data-reveal]');
    b.disabled = !done; b.textContent = done ? 'Show me the real line' : 'Keep going to ' + R0.x[R0.x.length - 1];
  }

  function reveal() {
    revealed = true; $('[data-reveal]').hidden = true; $('[data-redo]').hidden = true;
    var pl = el('polyline', { points: R0.target.vals.map(function (v, i) { return xp(i) + ',' + yp(v); }).join(' '), fill: 'none', stroke: '#2B6E43', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    var len = pl.getTotalLength ? pl.getTotalLength() : 800; pl.style.strokeDasharray = len; pl.style.strokeDashoffset = len; pl.getBoundingClientRect();
    pl.style.transition = 'stroke-dashoffset 1.2s ease'; requestAnimationFrame(function () { pl.style.strokeDashoffset = 0; });
    R0.target.vals.forEach(function (v, i) { var c = el('circle', { cx: xp(i), cy: yp(v), r: 3.6, fill: '#2B6E43', opacity: 0 }); setTimeout(function () { c.setAttribute('opacity', 1); }, 1200 * i / (R0.target.vals.length - 1)); });
    $('[data-lg]').insertAdjacentHTML('beforeend', '<span><i style="border-color:#2B6E43"></i>Real line</span>');
    var at = function (t) { return drawn[Math.round(t * STEPS)]; };
    var err = 0; for (var k = 0; k <= STEPS; k++) err += Math.abs(drawn[k] - valAt(R0.target.vals, k / STEPS)); err /= STEPS + 1;
    var score = Math.max(0, Math.round(100 - err / R0.ymax * 320)); scores[r] = score;
    var endU = at(1), endT = R0.target.vals[R0.target.vals.length - 1], endOk = Math.abs(endU - endT) <= R0.ymax * 0.08;
    var cx = null; for (k = 0; k <= STEPS; k++) { if (drawn[k] > valAt(R0.given.vals, k / STEPS)) { cx = k / STEPS * (R0.x.length - 1); break; } }
    var crossOk = cx !== null && cx >= R0.cross[0] - 0.15 && cx <= R0.cross[1] + 0.15;
    var yr = function (c) { var a = +R0.x[0], st = +R0.x[1] - a; return Math.round(a + c * st); };
    var checks = [[true, '<b>Start:</b> fixed for you at ' + u(R0.target.vals[0]) + '.'],
      [crossOk, crossOk ? '<b>Crossover:</b> your line overtook ' + R0.given.short + ' ' + R0.crossTxt + '. Spot on.'
        : cx === null ? '<b>Crossover:</b> your line never overtook ' + R0.given.short + '. The report says it did, ' + R0.crossTxt + '.'
        : '<b>Crossover:</b> yours crossed around ' + yr(cx) + '. The report says ' + R0.crossTxt + '.']];
    if (R0.levels) { var flat = Math.abs(at(1) - at(0.75)) <= R0.ymax * 0.1;
      checks.push([flat, flat ? '<b>Ending:</b> you levelled it off. That’s what “levelled off” looks like.' : '<b>Ending:</b> “levelled off” means it stopped rising. Yours was still moving at the end.']); }
    checks.push([endOk, '<b>End:</b> you finished at about ' + u(Math.round(endU)) + '. The real figure is ' + u(endT) + '.']);
    $('[data-big]').textContent = score + '%';
    $('[data-lbl]').textContent = score >= 85 ? 'Examiner’s eye!' : score >= 65 ? 'Very close' : 'Good start';
    $('[data-checks]').innerHTML = checks.map(function (c) { return '<li><span class="m ' + (c[0] ? 'ok' : 'no') + '">' + (c[0] ? '✓' : '!') + '</span><span>' + c[1] + '</span></li>'; }).join('');
    $('[data-lesson]').innerHTML = R0.lesson;
    $('[data-next]').textContent = r < ROUNDS.length - 1 ? 'Try a harder one →' : 'Finish the warm-up →';
    setTimeout(function () { var x = $('[data-res]'); x.hidden = false; x.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 1300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
