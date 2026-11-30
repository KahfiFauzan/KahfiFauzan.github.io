/* LembaraSmart project and restrained portfolio presentation. */
(function () {
  'use strict';
  const container = document.getElementById('projectCards');
  if (!container) return;
  const card = document.createElement('article');
  card.className = 'project lembara-card';
  card.dataset.filter = 'mobile';
  card.id = 'lembarasmart-project';
  card.innerHTML = `
    <div class="lembara-visual" aria-label="LembaraSmart library management project">
      <div class="lembara-visual-header"><span>LS / LembaraSmart</span><span class="lembara-visual-dot">● In development</span></div>
      <img class="lembara-official-logo" src="assets/lembarasmart-logo.svg" alt="LembaraSmart logo">
      <div class="lembara-visual-footer"><span>LIBRARY MANAGEMENT SYSTEM</span><span>WEB + MOBILE</span></div>
    </div>
    <div class="project-body">
      <div class="project-no">NEW / PERSONAL PROJECT · 2026</div>
      <h3>LembaraSmart <span class="lembara-status">In Progress</span></h3>
      <p>Aplikasi peminjaman buku yang menghubungkan katalog, anggota perpustakaan, peminjaman, dan pengembalian dalam satu sistem. Dirancang untuk website dan aplikasi Flutter dengan pembaruan data secara real-time.</p>
      <div class="tags"><span class="tag">Library System</span><span class="tag">Flutter</span><span class="tag">Web App</span><span class="tag">Barcode / QR (planned)</span></div>
      <div class="lembara-progress"><strong>Currently developing</strong><span>Catalog · Borrowing · Returns · Member management</span></div>
      <p class="lembara-footnote">Development in progress. Features and integration are not presented as completed or deployed.</p>
    </div>`;
  container.prepend(card);
  const spotlight = document.querySelector('.featured-spotlight');
  if (spotlight) {
    spotlight.classList.add('lembara-spotlight');
    spotlight.setAttribute('aria-label', 'Current project: LembaraSmart');
    spotlight.innerHTML = `<div class="spotlight-copy"><span class="spotlight-kicker">CURRENTLY BUILDING / 2026</span><h3>LembaraSmart</h3><p>A connected library management experience for web and mobile. Book discovery, lending and returns, with barcode scanning planned as part of the workflow.</p></div><div class="spotlight-actions"><a class="btn primary" href="#lembarasmart-project">View project</a><span class="lembara-status">In Progress</span></div>`;
  }
  const originalFilter = typeof filterProjects === 'function' ? filterProjects : null;
  if (originalFilter) {
    filterProjects = function (category) {
      originalFilter(category);
      const visible = category === 'all' || category === 'mobile';
      card.hidden = !visible;
      const count = document.getElementById('projectCount');
      if (count) {
        const shown = [...container.querySelectorAll('.project')].filter(el => !el.hidden).length;
        count.textContent = shown + ' of ' + container.querySelectorAll('.project').length + ' projects';
      }
    };
  }
  const total = document.getElementById('featuredProjectTotal');
  if (total) total.textContent = String(container.querySelectorAll('.project').length).padStart(2, '0');
  const count = document.getElementById('projectCount');
  if (count) count.textContent = container.querySelectorAll('.project').length + ' of ' + container.querySelectorAll('.project').length + ' projects';
})();
