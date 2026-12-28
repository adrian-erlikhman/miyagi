// miyagi.study/join/#<download code>.<plan code> (MIC-418): one link for a whole group. On a Mac the download starts by itself;
// "turn on my free access" hands the plan code to the app (miyagi://join), which uses it once the learner has signed in.
// Both codes are after the #, so the browser never sends them to a server. How many people can join is the server's count.
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  // The Mac download, sealed with the download code the way index.html does it (PBKDF2-SHA256, then AES-GCM). See the README.
  var SEALED = { salt: 'jeZM8ZGc8Epr+vAu3vZtQg==', iter: 150000, mac: 'ZlDZs3EEsJY4HwXNC4IbU5ld7b7ogPT0HDCYnk8PuGttlT/I8lalSmSi3X03618bLEKz947/Y7hrmFcnvmhECSyiN+AVbaV5nHJJ1DA=' };
  var link = /^#([a-z0-9]{6,40})\.([A-Z]{2,12}(?:-[2-9A-HJKMNP-TV-Z]{4}){3})$/i.exec(location.hash);
  var ua = navigator.userAgent;
  var isMac = /Macintosh/.test(ua) && !(navigator.maxTouchPoints > 1);
  var url = '';

  function show(name) { document.body.setAttribute('data-show', name); }
  function bytes(b64) { var s = atob(b64), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function unseal(code) {
    var S = window.crypto && crypto.subtle, box = bytes(SEALED.mac);
    if (!S) return Promise.reject(new Error('no webcrypto'));
    return S.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey'])
      .then(function (k) { return S.deriveKey({ name: 'PBKDF2', salt: bytes(SEALED.salt), iterations: SEALED.iter, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['decrypt']); })
      .then(function (key) { return S.decrypt({ name: 'AES-GCM', iv: box.slice(0, 12) }, key, box.slice(12)); })
      .then(function (buf) { return new TextDecoder().decode(buf); });
  }
  function download() { $('#dl').textContent = 'your download has started.'; location.href = url; }
  // A reload doesn't download a second time.
  function firstTime() {
    try { if (sessionStorage.getItem('miyagi-join')) return false; sessionStorage.setItem('miyagi-join', '1'); } catch (e) {}
    return true;
  }

  addEventListener('hashchange', function () { location.reload(); });
  if (!link) return show('broken');
  unseal(link[1].toLowerCase()).then(function (u) {
    url = u;
    if (!isMac) {
      $('#where').textContent = /Windows/.test(ua) ? 'miyagi runs on a mac for now. windows comes later.' : 'miyagi runs on a mac. open this same link there and the download starts by itself.';
      return show('elsewhere');
    }
    show('mac');
    if (firstTime()) download();
  }, function () { show('broken'); });

  $('#again').addEventListener('click', function () { if (url) download(); });

  var nothing;
  addEventListener('blur', function () { clearTimeout(nothing); });
  $('#on').addEventListener('click', function () {
    clearTimeout(nothing);
    $('#tip').textContent = 'if your browser asks, choose open miyagi.';
    // The page can't see whether miyagi opened. Still in front after a few seconds: most likely it isn't installed yet.
    nothing = setTimeout(function () { $('#tip').textContent = 'nothing happened? open miyagi from applications once, then press this again.'; }, 4000);
    location.href = 'miyagi://join?code=' + link[2].toUpperCase();
  });

  $('#send').addEventListener('click', function () {
    var b = this, full = location.href;
    if (navigator.share) { navigator.share({ title: 'miyagi', url: full }).catch(function () {}); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(full) : Promise.reject()).then(
      function () { b.textContent = 'link copied'; }, function () { b.textContent = 'copy the link from the address bar'; });
  });
})();
