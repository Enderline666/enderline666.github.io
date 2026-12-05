(function () {
  if (!window.matchMedia('(hover: hover)').matches) return;

  var liens = document.querySelectorAll('[data-apercu]');
  if (!liens.length) return;

  var img = document.createElement('img');
  img.className = 'apercu';
  img.alt = '';
  document.body.appendChild(img);

  var decalage = 24;

  function placer(e) {
    var l = img.offsetWidth;
    var h = img.offsetHeight;
    var x = e.clientX + decalage;
    var y = e.clientY + decalage;

    if (x + l > window.innerWidth)  x = e.clientX - l - decalage;
    if (y + h > window.innerHeight) y = window.innerHeight - h;
    if (y < 0) y = 0;

    img.style.left = x + 'px';
    img.style.top = y + 'px';
  }

  liens.forEach(function (lien) {
    lien.addEventListener('mouseenter', function (e) {
      img.src = lien.getAttribute('data-apercu');
      placer(e);
      img.classList.add('visible');
    });

    lien.addEventListener('mousemove', placer);

    lien.addEventListener('mouseleave', function () {
      img.classList.remove('visible');
    });
  });
})();