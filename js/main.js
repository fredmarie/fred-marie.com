// fred-marie.com — JS minimal (pas de framework, pas de dépendance)

// Menu mobile
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Placeholders gradient : si une image définitive manque dans /images/,
// on retire le <img> cassé pour laisser le dégradé visible.
(function () {
  document.querySelectorAll('img[data-ph]').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) { img.remove(); return; }
    img.addEventListener('error', function () { img.remove(); });
  });
})();

// Façade vidéo YouTube : l'iframe (youtube-nocookie) n'est injectée qu'au clic.
(function () {
  document.querySelectorAll('.video-facade').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-video-id');
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
      iframe.title = btn.getAttribute('aria-label') || 'Video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      btn.replaceWith(iframe);
    });
  });
})();

// Apparition douce au défilement. La classe .reveal est posée ici :
// sans JS (ou sans IntersectionObserver), rien n'est masqué.
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var targets = document.querySelectorAll('.project-card, .section-head, .split, .duo-item');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  targets.forEach(function (el, i) {
    // léger décalage entre colonnes de la grille
    el.style.setProperty('--reveal-delay', (i % 3) * 90 + 'ms');
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Sécurité : si l'observer est différé (onglet en arrière-plan, navigateur
  // économe), tout est révélé au bout de 2,5 s — rien ne doit rester invisible.
  setTimeout(function () {
    targets.forEach(function (el) { el.classList.add('in'); });
    observer.disconnect();
  }, 2500);
})();
