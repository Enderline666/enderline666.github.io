(function () {
  var images = document.querySelectorAll('.galerie img');
  if (!images.length) return;

  var fond = document.createElement('div');
  fond.className = 'visionneuse';
  fond.setAttribute('role', 'dialog');
  fond.setAttribute('aria-modal', 'true');

  var grande = document.createElement('img');
  var legende = document.createElement('p');

  fond.appendChild(grande);
  fond.appendChild(legende);
  document.body.appendChild(fond);

  function ouvrir(img) {
    var fig = img.closest('figure');
    var cap = fig ? fig.querySelector('figcaption') : null;

    grande.src = img.currentSrc || img.src;
    grande.alt = img.alt;
    legende.textContent = cap ? cap.textContent : '';

    fond.classList.add('ouverte');
    document.body.style.overflow = 'hidden';
  }

  function fermer() {
    fond.classList.remove('ouverte');
    document.body.style.overflow = '';
  }

  images.forEach(function (img) {
    img.addEventListener('click', function () {
      ouvrir(img);
    });
  });

  fond.addEventListener('click', fermer);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fermer();
  });
})();
