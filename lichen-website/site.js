// Shared by both pages: the phone menu and the screenshot viewer.
(function () {
  let nav = document.getElementById('site-nav');
  let toggle = document.getElementById('nav-toggle');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  // Choosing a link must close the menu: most links stay on this page, so an open menu would hide where they went.
  nav.querySelectorAll('.nav-links a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  // Coming back with the browser's Back button restores the page as it was left
  window.addEventListener('pageshow', function () { setMenu(false); });

  // The moving water picture plays only while it's on the screen, and never for people who've asked for less movement
  let loop = document.querySelector('video.loop');
  if (loop && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new IntersectionObserver(function (seen) {
      if (seen[0].isIntersecting) loop.play().catch(function () {}); else loop.pause();
    }, { threshold: 0.4 }).observe(loop);
  }

  let modal = document.getElementById('img-modal');
  let modalImg = document.getElementById('img-modal-img');
  let closeBtn = document.getElementById('img-modal-close');
  let opener = null;

  function closeModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modalImg.removeAttribute('src');
    if (opener) opener.focus();
  }

  document.querySelectorAll('.shot-open').forEach(function (btn) {
    btn.addEventListener('click', function () {
      let img = btn.querySelector('img');
      opener = btn;
      modalImg.src = img.currentSrc || img.src;
      modalImg.alt = img.alt;
      modalImg.classList.toggle('tall', img.naturalHeight > img.naturalWidth);
      modal.classList.add('open');
      closeBtn.focus();
    });
  });
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); setMenu(false); }
  });
})();
