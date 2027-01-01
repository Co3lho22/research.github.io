(function () {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('section').forEach(function (el) {
    el.classList.add('fade-in');
    observer.observe(el);
  });

  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  var lightboxImg = document.createElement('img');
  lightboxImg.className = 'lightbox-img';
  var lightboxCaption = document.createElement('div');
  lightboxCaption.className = 'lightbox-caption';
  lightbox.appendChild(lightboxImg);
  lightbox.appendChild(lightboxCaption);
  document.body.appendChild(lightbox);

  document.querySelectorAll('.entry-content figure img').forEach(function (img) {
    img.addEventListener('click', function () {
      lightboxImg.src = img.src;
      var figcaption = img.closest('figure').querySelector('figcaption');
      lightboxCaption.textContent = figcaption ? figcaption.textContent : '';
      lightbox.style.display = 'flex';
    });
  });

  lightbox.addEventListener('click', function () {
    lightbox.style.display = 'none';
  });
})();
