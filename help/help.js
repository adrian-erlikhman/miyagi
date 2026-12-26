// miyagi.study/help (MIC-114). The install checklist: pick a step to see what's on screen, tick it when done.
// Ticks stay in this browser (localStorage "miyagi-help"); each part you finish grows one pad of the bonsai.
// Under 980px the stage moves under the picked step. Nothing is sent anywhere.
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var KEY = 'miyagi-help', N = 9, PARTS = { 1: [1, 2, 3], 2: [5, 6, 7, 8], 3: [9] }, REQ = [1, 2, 3, 5, 6, 7, 8, 9];
  var stage = $('#stage'), guide = $('#guide'), cv = $('#cv'), view = $('#view'), cap = $('#cap'), islT = $('#islT'), isl = $('#isl');
  var prev = $('#prev'), next = $('#next'), pads = $$('.tree [data-g]');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrow = window.matchMedia ? matchMedia('(max-width: 980px)') : { matches: false };
  var NAMES = { 1: 'download', 2: 'drag to applications', 3: 'open it', 4: 'safe storage', 5: 'sign in', 6: 'screen recording', 7: 'accessibility', 8: 'vs code companion', 9: 'first lesson' };
  var done = {}, cur = 0, timers = [];

  try { (JSON.parse(localStorage.getItem(KEY) || '[]') || []).forEach(function (n) { if (n >= 1 && n <= N) done[n] = true; }); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(Object.keys(done).map(Number))); } catch (e) {} }
  function li(n) { return $('.st[data-s="' + n + '"]'); }

  function paint() {
    $$('.st').forEach(function (el) {
      var n = +el.getAttribute('data-s'), on = !!done[n];
      el.classList.toggle('done', on);
      $('.tick', el).setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    Object.keys(PARTS).forEach(function (p) {
      var all = PARTS[p].every(function (n) { return done[n]; }), em = $('[data-pc="' + p + '"]');
      if (em) { em.textContent = all ? 'done' : ''; em.classList.toggle('ok', all); }
      pads.forEach(function (g) { if (g.getAttribute('data-g') === p) g.classList.toggle('on', all); });
    });
    var c = REQ.filter(function (n) { return done[n]; }).length;
    islT.textContent = c === REQ.length ? 'all set' : c + ' of ' + REQ.length + ' done';
    isl.classList.toggle('fin', c === REQ.length);
  }

  // The pictures that move: System Settings' switch flips (step 7: miyagi joins the list), then miyagi's row turns green.
  function play(n) {
    timers.forEach(clearTimeout); timers = [];
    var pic = $('.pic[data-p="' + n + '"]'); if (!pic) return;
    var sw = $('[data-sw]', pic), row = $('[data-row]', pic), ring = $('.ring', pic), to = $('[data-ring]', pic);
    // The ring sits 5 px around the thing to press, measured on the unscaled 560x380 canvas.
    if (ring && to) {
      var s = cv.getBoundingClientRect().width / 560 || 1, a = to.getBoundingClientRect(), o = pic.getBoundingClientRect();
      ring.style.cssText = 'left:' + ((a.left - o.left) / s - 5) + 'px;top:' + ((a.top - o.top) / s - 5) + 'px;width:' + (a.width / s + 10) + 'px;height:' + (a.height / s + 10) + 'px';
    }
    if (sw) sw.classList.remove('on');
    if (row) row.classList.remove('ok');
    if (calm) { if (sw) sw.classList.add('on'); if (row) row.classList.add('ok'); return; }
    var loop = function () {
      if (sw) sw.classList.remove('on');
      if (row) row.classList.remove('ok');
      if (sw) timers.push(setTimeout(function () { sw.classList.add('on'); }, 1100));
      if (row) timers.push(setTimeout(function () { row.classList.add('ok'); }, sw ? 1900 : 1500));
      timers.push(setTimeout(loop, 5600));
    };
    loop();
  }

  function fit() {
    var w = view.clientWidth; if (!w) return;
    var s = Math.min(1.4, w / 560);
    cv.style.transform = 'scale(' + s + ')';
    view.style.height = Math.round(380 * s) + 'px';
  }

  function place() {
    if (narrow.matches && cur) { var slot = $('.slot', li(cur)); if (stage.parentNode !== slot) slot.appendChild(stage); }
    else if (!narrow.matches && stage.parentNode !== guide) guide.appendChild(stage);
    fit();
  }

  function pick(n, scroll) {
    if (n < 1 || n > N) return;
    cur = n;
    $$('.st').forEach(function (el) { el.classList.toggle('sel', +el.getAttribute('data-s') === n); });
    $$('.pic').forEach(function (p) { p.classList.toggle('on', +p.getAttribute('data-p') === n); });
    cap.innerHTML = '<b>step ' + n + ' of ' + N + '</b> · ' + NAMES[n] + (n === 7 ? ', macOS 27.3' : '') + ' · drawn, not a screenshot';
    prev.disabled = n === 1;
    next.textContent = n === N ? 'done' : 'done, next step';
    place(); play(n);
    if (scroll && narrow.matches) li(n).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  }

  $$('.st').forEach(function (el) {
    var n = +el.getAttribute('data-s');
    $('.tick', el).addEventListener('click', function () {
      if (done[n]) delete done[n]; else done[n] = true;
      save(); paint();
    });
    $('[data-sel]', el).addEventListener('click', function () { pick(n); });
    // The whole row picks the step (a bigger target than the title), except its tick, links and the stage under it.
    el.addEventListener('click', function (e) { if (cur !== n && !e.target.closest('.tick, a, button, .stage')) pick(n); });
  });
  prev.addEventListener('click', function () { pick(cur - 1, true); });
  next.addEventListener('click', function () {
    done[cur] = true; save(); paint();
    if (cur < N) pick(cur + 1, true);
  });
  if (narrow.addEventListener) narrow.addEventListener('change', place);
  window.addEventListener('resize', fit);

  // A link to a problem (/help/#t-keychain) opens it.
  function openHash() {
    var id = decodeURIComponent(location.hash.slice(1)), d = id && document.getElementById(id);
    if (d && d.tagName === 'DETAILS') d.open = true;
  }
  window.addEventListener('hashchange', openHash);
  openHash();

  paint();
  var first = 1; for (var i = 1; i <= N; i++) if (!done[i] && i !== 4) { first = i; break; }
  pick(first);
  window.miyagiHelp = { pick: pick, reset: function () { done = {}; save(); paint(); pick(1); } };
})();
