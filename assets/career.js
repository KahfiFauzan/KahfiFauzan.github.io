
(() => {
  const dialog = document.getElementById('careerPhotoDialog');
  const image = document.getElementById('careerPhotoFull');
  const title = document.getElementById('careerPhotoTitle');
  const caption = document.getElementById('careerPhotoCaption');
  let opener = null;
  document.querySelectorAll('.career-photo').forEach(button => {
    button.addEventListener('click', () => {
      opener = button;
      const thumb = button.querySelector('img');
      image.src = thumb.getAttribute('src');
      image.alt = thumb.alt;
      title.textContent = button.dataset.title;
      caption.textContent = button.dataset.caption;
      dialog.showModal();
    });
  });
  document.getElementById('careerPhotoClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { image.removeAttribute('src'); if (opener) opener.focus({preventScroll:true}); });
})();
