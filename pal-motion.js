/* Peace Audio Labs · capa de animaciones compartida.
   Se configura con atributos data-* en la etiqueta <script>:
   data-reveal  : elementos que aparecen al hacer scroll
   data-tilt    : imagen principal que flota y se inclina con el mouse
   data-cards   : tarjetas con inclinación 3D y borde iluminado al pasar el mouse
   data-aurora  : sección donde se coloca la aurora de fondo
   data-glow    : color del brillo de las tarjetas (r,g,b) */
(function () {
  var me = document.currentScript, cfg = me ? me.dataset : {};
  var R = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var H = matchMedia('(hover:hover)').matches;
  var glow = cfg.glow || '46,230,197';
  var gold = cfg.tone === 'gold';
  var css = '' +
    '#pm-prog{position:fixed;top:0;left:0;height:2px;width:0;z-index:9999;background:' + (gold ? 'linear-gradient(90deg,#997315,#f9e29c 50%,#d4af37)' : 'linear-gradient(90deg,#38bdf8,#2ee6c5 60%,#d4af37)') + ';box-shadow:0 0 12px rgba(' + glow + ',.55);pointer-events:none}' +
    '.pm-rv{opacity:0;transform:translateY(46px);transition:opacity 1.2s cubic-bezier(.2,.7,.2,1),transform 1.2s cubic-bezier(.2,.7,.2,1);transition-delay:var(--pm-d,0s)}' +
    '.pm-rv.pm-zoom{transform:translateY(46px) scale(.94)}' +
    '.pm-rv.pm-on{opacity:1;transform:none}' +
    '.pm-done{transition:transform .35s ease-out,border-color .35s,box-shadow .35s!important;transition-delay:0s!important}' +
    '.pm-float{animation:pmFloat 8s ease-in-out infinite}@keyframes pmFloat{0%,100%{translate:0 0}50%{translate:0 -10px}}' +
    '.pm-tilt{position:relative;transition:transform .4s ease-out;will-change:transform}' +
    '.pm-tilt:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(105deg,transparent 40%,rgba(230,252,255,.13) 50%,transparent 60%);background-size:260% 100%;background-position:150% 0;animation:pmSheen 7s ease-in-out 2.4s infinite}' +
    '@keyframes pmSheen{0%{background-position:150% 0}45%,100%{background-position:-60% 0}}' +
    '.pm-card{position:relative}' +
    '.pm-card:before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;background:radial-gradient(380px circle at var(--mx,50%) var(--my,0%),rgba(' + glow + ',.75),transparent 45%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:0;transition:opacity .4s;z-index:3}' +
    '.pm-card:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(500px circle at var(--mx,50%) var(--my,0%),rgba(' + glow + ',.07),transparent 40%);opacity:0;transition:opacity .4s;z-index:1}' +
    '.pm-card:hover:before,.pm-card:hover:after{opacity:1}' +
    '.pm-au{position:absolute;border-radius:50%;filter:blur(80px);mix-blend-mode:screen;pointer-events:none;z-index:0;opacity:.5}' +
    '.pm-au.a{width:640px;height:420px;left:calc(50% - 600px);top:-140px;background:radial-gradient(closest-side,' + (gold ? 'rgba(212,175,55,.34)' : 'rgba(56,189,248,.5)') + ',transparent);animation:pmA1 17s ease-in-out infinite alternate}' +
    '.pm-au.b{width:600px;height:400px;left:calc(50% - 20px);top:-120px;background:radial-gradient(closest-side,' + (gold ? 'rgba(249,226,156,.22)' : 'rgba(46,230,197,.4)') + ',transparent);animation:pmA2 21s ease-in-out infinite alternate}' +
    '.pm-au.c{width:520px;height:340px;left:calc(50% - 260px);top:220px;background:radial-gradient(closest-side,' + (gold ? 'rgba(153,115,21,.3)' : 'rgba(212,175,55,.18)') + ',transparent);animation:pmA3 24s ease-in-out infinite alternate}' +
    '@keyframes pmA1{to{transform:translate(170px,70px) scale(1.2)}}@keyframes pmA2{to{transform:translate(-190px,50px) scale(.85)}}@keyframes pmA3{to{transform:translate(80px,-60px) scale(1.25)}}' +
    '@media(max-width:640px){.pm-au{filter:blur(60px)}.pm-au.a{left:-220px}.pm-au.b{left:20px}}' +
    '@media(prefers-reduced-motion:reduce){.pm-rv{opacity:1!important;transform:none!important;transition:none!important}.pm-float,.pm-tilt:after,.pm-au{animation:none!important}}';
  function init() {
  var st = document.createElement("style"); st.textContent = css.replace(/(^|[{},])\s*([.#]pm-)/g, "$1html $2"); document.body.appendChild(st);

  function all(sel) { if (!sel) return []; try { return Array.prototype.slice.call(document.querySelectorAll(sel)); } catch (e) { return []; } }
  function inModal(el) { return !!el.closest('dialog,[id$="-modal"],.modal'); }

  // Barra de progreso
  var pb = document.createElement('div'); pb.id = 'pm-prog'; document.body.appendChild(pb);
  function sc() { var d = document.documentElement, m = d.scrollHeight - d.clientHeight; pb.style.width = (m > 0 ? d.scrollTop / m * 100 : 0) + '%'; }
  addEventListener('scroll', sc, { passive: true }); sc();

  // Aurora
  all(cfg.aurora).forEach(function (sec) {
    if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
    sec.style.overflow = sec.style.overflow || 'hidden';
    ['a', 'b', 'c'].forEach(function (k) { var d = document.createElement('div'); d.className = 'pm-au ' + k; sec.insertBefore(d, sec.firstChild); });
    Array.prototype.forEach.call(sec.children, function (ch) { if (!ch.classList.contains('pm-au') && getComputedStyle(ch).position === 'static') { ch.style.position = 'relative'; ch.style.zIndex = '1'; } });
  });

  // Imagen principal: flotar + inclinar
  all(cfg.tilt).forEach(function (el) {
    el.classList.add('pm-tilt');
    var wrap = document.createElement('div'); wrap.className = 'pm-float';
    el.parentNode.insertBefore(wrap, el); wrap.appendChild(el);
    if (!H || R) return;
    var zone = wrap.parentNode, tx = 0, ty = 0, cx = 0, cy = 0, run = false;
    function tick() {
      cx += (tx - cx) * .12; cy += (ty - cy) * .12;
      el.style.transform = 'perspective(1400px) rotateY(' + cx.toFixed(3) + 'deg) rotateX(' + cy.toFixed(3) + 'deg)';
      if (Math.abs(tx - cx) > .01 || Math.abs(ty - cy) > .01) requestAnimationFrame(tick);
      else { run = false; if (!tx && !ty) el.style.transform = ''; }
    }
    function go() { if (!run) { run = true; requestAnimationFrame(tick); } }
    el.style.transition = 'none';
    zone.addEventListener('mousemove', function (e) { var r = zone.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; tx = Math.max(-8, Math.min(8, x * 8)); ty = Math.max(-6, Math.min(6, -y * 6)); go(); });
    zone.addEventListener('mouseleave', function () { tx = 0; ty = 0; go(); });
  });

  // Tarjetas con brillo e inclinación
  var cards = all(cfg.cards).filter(function (c) { return !inModal(c); });
  cards.forEach(function (c) {
    c.classList.add('pm-card');
    if (!H || R) return;
    c.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%'); c.style.transform = 'perspective(900px) rotateY(' + ((x - .5) * 6) + 'deg) rotateX(' + ((.5 - y) * 5) + 'deg) translateY(-4px)'; });
    c.addEventListener('mouseleave', function () { c.style.transform = ''; });
  });


  // Pie de página común de la línea Unity
  if (cfg.footer !== undefined) {
    if (!document.querySelector('link[href*="Great+Vibes"]')) { var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@500;600&family=Great+Vibes&display=swap'; document.head.appendChild(lk); }
    var fs = document.createElement('style');
    fs.textContent = (gold ? 'html .pm-foot:before{content:"";position:absolute;left:0;right:0;top:0;height:1px;z-index:2;background:linear-gradient(90deg,transparent,rgba(212,175,55,.65),rgba(249,226,156,.7),rgba(212,175,55,.65),transparent)}html .pm-foot:after{content:"";position:absolute;top:-1px;z-index:2;left:-20%;width:20%;height:3px;background:linear-gradient(90deg,transparent,#e6c466,#fff6d0,#e6c466,transparent);animation:pmgsw 7s ease-in-out infinite}@keyframes pmgsw{0%{left:-20%;opacity:1}56%{opacity:1}60%{left:100%;opacity:0}100%{left:100%;opacity:0}}@media(prefers-reduced-motion:reduce){html .pm-foot:after{display:none}}' : 'html .pm-foot:before{content:"";position:absolute;left:0;right:0;top:0;height:1px;z-index:2;background:linear-gradient(90deg,transparent,rgba(58,168,255,.6),rgba(46,242,201,.6),transparent)}html .pm-foot:after{content:"";position:absolute;top:-1px;z-index:2;left:-20%;width:20%;height:3px;background:linear-gradient(90deg,transparent,#7cc8ff,#d8fff4,#5ef5d5,transparent);animation:pmusw 7s ease-in-out infinite}@keyframes pmusw{0%{left:-20%}60%,100%{left:100%}}@media(prefers-reduced-motion:reduce){html .pm-foot:after{display:none}}') + 'html .pm-foot{position:relative;overflow:hidden;z-index:5;border-top:0;padding:56px 20px 40px;text-align:center;background:#04080f;font-family:Inter,system-ui,sans-serif}' +
      'html .pm-foot .sig small{display:block;font:600 11px Barlow,sans-serif;letter-spacing:.4em;color:#7c8ea3}' +
      'html .pm-foot .sig span{display:block;font:400 54px/1.1 "Great Vibes",cursive;background:linear-gradient(90deg,#f6e7b0,#d4af37 60%,#b8901f);-webkit-background-clip:text;background-clip:text;color:transparent;padding:4px 10px}' +
      'html .pm-foot .sig i{display:block;width:180px;height:1px;margin:4px auto 0;background:linear-gradient(90deg,transparent,#d4af37,transparent)}' +
      'html .pm-foot .org{margin:22px 0 0;font:600 12px Barlow,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#eef4fb}' +
      'html .pm-foot .web{display:block;width:max-content;margin:22px auto 0;padding:8px 4px;text-decoration:none;color:#eef4fb}html .pm-foot .web:hover{color:#2ee6c5}' +
      'html .pm-foot .bk{display:inline-block;margin-top:14px;padding:12px 4px;font-size:13px;color:#7c8ea3;text-decoration:none}html .pm-foot .bk:hover{color:#eef4fb}' +
      '@media(max-width:640px){html .pm-foot .sig span{font-size:44px}}';
    document.body.appendChild(fs);
    var f = document.createElement('footer'); f.className = 'pm-foot';
    f.innerHTML = '<div class="sig"><small>DESIGNED BY</small><span>Nacho Peace</span><i></i></div><p class="org">Peace Audio Labs · OD Records Studios</p><a class="org web" href="https://www.nachopeace.com" target="_blank" rel="noopener noreferrer">www.nachopeace.com</a><a class="bk" href="index.html"></a>';
    var old = document.querySelector('body > footer, body > div > footer, main ~ footer');
    if (old) old.parentNode.replaceChild(f, old); else document.body.appendChild(f);
    var bk = f.querySelector('.bk');
    var setBk = function () { bk.textContent = (document.documentElement.lang || 'es').indexOf('en') === 0 ? '← Back to Peace Audio Labs' : '← Volver a Peace Audio Labs'; };
    setBk(); new MutationObserver(setBk).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    var fr = [f.querySelector('.sig'), f.querySelector('p.org'), f.querySelector('.web'), bk];
    fr.forEach(function (el, i) { el.style.setProperty('--pm-d', (i * 0.12).toFixed(2) + 's'); el.classList.add('pm-rv'); });
    if (fr[0]) fr[0].classList.add('pm-zoom');
    var showFoot = function () { fr.forEach(function (el) { el.classList.add('pm-on'); }); };
    if (R || !('IntersectionObserver' in window)) showFoot();
    else { var fio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { showFoot(); fio.disconnect(); } }, { threshold: 0 }); fio.observe(f); }
  }
  // Aparición al hacer scroll, escalonada entre hermanos
  var rv = all(cfg.reveal).filter(function (el) { return !inModal(el); });
  var seen = new Set();
  rv.forEach(function (el) {
    if (seen.has(el)) return; seen.add(el);
    var sibs = Array.prototype.filter.call(el.parentNode.children, function (s) { return rv.indexOf(s) > -1; });
    var i = Math.max(0, sibs.indexOf(el));
    el.style.setProperty('--pm-d', (Math.min(i, 6) * 0.12).toFixed(2) + 's');
    el.classList.add('pm-rv');
    if (el.matches('img,figure,.pm-zoom-me') || el.querySelector('img') && el.children.length <= 2) el.classList.add('pm-zoom');
  });
  function show(el) { el.classList.add('pm-on'); setTimeout(function () { if (el.classList.contains('pm-card')) el.classList.add('pm-done'); el.style.removeProperty('--pm-d'); }, 1500); }
  if (R || !('IntersectionObserver' in window)) { rv.forEach(show); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  rv.forEach(function (el) { io.observe(el); });
  var tk = 0; addEventListener('scroll', function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; var h = innerHeight * 0.95; document.querySelectorAll('.pm-rv:not(.pm-on)').forEach(function (el) { if (el.getBoundingClientRect().top < h) show(el); }); }); }, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); }); else setTimeout(init, 0);
})();
