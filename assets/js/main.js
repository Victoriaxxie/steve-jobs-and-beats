/* From Beat to Byte — interactions (vanilla JS, no dependencies) */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Image placeholders ----------
     Any <img> whose file is missing becomes a labelled grey block showing
     the expected filename and the suggested subject (data-ph). */
  function toPlaceholder(img) {
    if (img.dataset.phDone) return;
    img.dataset.phDone = '1';
    var ph = document.createElement('div');
    ph.className = 'ph';
    ph.setAttribute('role', 'img');
    ph.setAttribute('aria-label', img.alt || 'Image placeholder');
    var top = document.createElement('span');
    top.className = 'label';
    top.textContent = 'Image placeholder — ' + (img.dataset.ph || img.alt || '');
    var bottom = document.createElement('span');
    bottom.className = 'label ph__file';
    bottom.textContent = img.getAttribute('src');
    ph.appendChild(top);
    ph.appendChild(bottom);
    img.replaceWith(ph);
  }
  document.querySelectorAll('figure img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) toPlaceholder(img);
    else img.addEventListener('error', function () { toPlaceholder(img); });
  });

  /* ---------- 2. Figure numbers + image credits ---------- */
  var credits = document.getElementById('credits');
  document.querySelectorAll('figure[data-credit]').forEach(function (fig, i) {
    var n = 'Fig. ' + (i + 1);
    var no = fig.querySelector('.fig-no');
    if (no) no.textContent = n + ' —';
    var cap = fig.querySelector('figcaption');
    if (cap && !cap.querySelector('.figcap__credit')) {
      var cr = document.createElement('span');
      cr.className = 'figcap__credit';
      cr.textContent = fig.dataset.credit;
      cap.appendChild(cr);
    }
    if (credits) {
      var li = document.createElement('li');
      var lab = document.createElement('span');
      lab.className = 'label';
      lab.textContent = n;
      var txt = document.createElement('span');
      var title = fig.dataset.title;
      txt.textContent = (title ? title + '. ' : '') + fig.dataset.credit;
      li.appendChild(lab);
      li.appendChild(txt);
      credits.appendChild(li);
    }
  });

  /* ---------- 3. Split headlines into masked lines ---------- */
  document.querySelectorAll('[data-split]').forEach(function (el) {
    var parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts.map(function (p, i) {
      return '<span class="line"><span style="transition-delay:' + (i * 0.09).toFixed(2) + 's">' + p.trim() + '</span></span>';
    }).join('');
  });

  /* ---------- 4. Scroll-triggered reveals ---------- */
  var targets = document.querySelectorAll('[data-split], .fade, .reveal, .rule');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    targets.forEach(function (t) { t.classList.add('is-in'); });
  } else {
    // Small stagger for consecutive .fade siblings
    document.querySelectorAll('.fade').forEach(function (el) {
      var prev = el.previousElementSibling, k = 0;
      while (prev && prev.classList.contains('fade') && k < 4) { k++; prev = prev.previousElementSibling; }
      if (k) el.style.transitionDelay = (k * 0.08) + 's';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ---------- 5. Active section in nav ---------- */
  var links = document.querySelectorAll('.nav__links a');
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('is-active'); });
        var a = byId[e.target.id];
        if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });
  }

  /* Hide the desktop top nav while the cover (which has its own chapter bar) is on screen */
  var cover = document.getElementById('top');
  if (cover && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      document.body.classList.toggle('hero-in', e[0].isIntersecting);
    }, { threshold: 0.35 }).observe(cover);
  }

  /* ---------- 6. Mobile index menu ---------- */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Index';
    root.style.overflow = open ? 'hidden' : '';
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  }
  /* ---------- 7. Line a photo up with a given line of its passage ----------
     <figure data-align-to="id"> gets a top margin so it starts level with
     that element. Desktop only; on narrow screens the layout is one column. */
  var aligned = document.querySelectorAll('[data-align-to]');
  function topWithin(el, stop) {
    var y = 0;
    while (el && el !== stop) { y += el.offsetTop; el = el.offsetParent; }
    return y;
  }
  function alignFigures() {
    aligned.forEach(function (fig) {
      var target = document.getElementById(fig.dataset.alignTo);
      fig.style.marginTop = '';
      if (!target || window.innerWidth <= 900) return;
      var section = fig.closest('section');
      var d = topWithin(target, section) - topWithin(fig, section);
      if (d > 0) fig.style.marginTop = d + 'px';
    });
  }
  if (aligned.length) {
    alignFigures();
    window.addEventListener('resize', alignFigures);
    window.addEventListener('load', alignFigures);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(alignFigures);
  }
})();
