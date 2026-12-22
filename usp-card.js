/* Tarjeta de Unity Session Pro en la portada.
   Reemplaza la tarjeta "Próximamente" por un enlace a unity-session-pro.html (ES / EN).
   Para volver a la tarjeta anterior: borra la línea <script src="usp-card.js" defer></script> de index.html. */
(function () {
  var old = document.querySelector('#plugins-grid aside');
  if (!old) return;
  if (typeof translations !== 'undefined') {
    Object.assign(translations.es, {
      lab_badge: 'Exclusivo',
      lab_desc: 'Ordena tus stems y crea la sesión en tu DAW. Herramienta interna de OD Records Studios.',
      lab_teaser_cta: 'Conocer más'
    });
    Object.assign(translations.en, {
      lab_badge: 'Exclusive',
      lab_desc: 'Sorts your stems and builds the session in your DAW. In-house tool of OD Records Studios.',
      lab_teaser_cta: 'Learn more'
    });
  }
  var a = document.createElement('a');
  a.href = 'unity-session-pro.html';
  a.className = 'lg:col-span-2 rounded-2xl border border-gold/40 hover:border-gold bg-gradient-to-b from-cyan-500/[0.07] to-gold/10 p-5 flex flex-col items-center justify-center text-center relative overflow-hidden group transition-all';
  a.innerHTML =
    '<div class="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-emerald-400 to-gold"></div>' +
    '<div class="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-400/35 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"><svg viewBox="0 0 36 24" class="w-6 h-4 text-cyan-300"><path d="M2 12 Q8 2, 14 12 T26 12 T34 9" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"></path></svg></div>' +
    '<span data-i18n="lab_badge" class="font-tech text-[11px] font-bold uppercase tracking-wider text-gold-light border border-gold/40 px-2.5 py-0.5 rounded-full mb-2.5 bg-gold/10">Exclusivo</span>' +
    '<h3 class="font-display font-extrabold text-sm tracking-wide text-white uppercase leading-snug mb-1.5">UNITY SESSION <span class="text-cyan-300">PRO</span></h3>' +
    '<p data-i18n="lab_desc" class="text-[11px] text-neutral-300 leading-relaxed">Ordena tus stems y crea la sesión en tu DAW. Herramienta interna de OD Records Studios.</p>' +
    '<span data-i18n="lab_teaser_cta" class="mt-3 font-tech text-xs font-bold uppercase tracking-widest text-gold-light group-hover:text-white transition-colors">Conocer más</span>';
  old.replaceWith(a);
  if (typeof setLanguage === 'function' && typeof currentLang !== 'undefined') setLanguage(currentLang);
})();
