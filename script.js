/* Simple interactivity for the portfolio */

document.addEventListener('DOMContentLoaded', () => {
  // ========== Dark / Light mode toggle ==========
  const toggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Load saved preference
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    body.classList.add('dark');
    if (toggleBtn) toggleBtn.textContent = '☀️';
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark');
      const isDark = body.classList.contains('dark');
      toggleBtn.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // ========== Gallery lightbox ==========
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxIcon = document.getElementById('lightbox-icon');
  const closeBtn = document.querySelector('.lightbox-close');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      if (!lightbox) return;
      lightboxTitle.textContent = item.dataset.title || 'Gallery item';
      lightboxDesc.textContent = item.dataset.desc || '';
      lightboxIcon.textContent = item.dataset.icon || '🖼️';
      lightbox.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('active');
    });
  }

  // Escape key closes lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox) {
      lightbox.classList.remove('active');
    }
  });
});
