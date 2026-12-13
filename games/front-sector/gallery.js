(() => {
  const viewer = document.querySelector('.sector-view');
  if (!viewer.showModal) return;
  const links = [...document.querySelectorAll('.sector-gallery a')];
  const photo = viewer.querySelector('img');
  const label = viewer.querySelector('span');
  let current = 0;

  function show(i) {
    current = (i + links.length) % links.length;
    const link = links[current];
    photo.src = link.href;
    photo.alt = link.querySelector('img').alt;
    label.textContent = (current + 1) + ' / ' + links.length + ' · ' + link.querySelector('strong').textContent;
  }

  links.forEach((link, i) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(i);
      viewer.showModal();
    });
  });
  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();
