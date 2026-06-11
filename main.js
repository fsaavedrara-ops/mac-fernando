// Marcar enlace activo según la página actual
(function () {
  const links = document.querySelectorAll('.nav-links a');
  const current = location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    if (link.getAttribute('href') === current) {
      link.classList.add('active');
    }
  });
})();

// Efecto 3D en la tarjeta (solo en inicio)
(function () {
  const card = document.getElementById('card');
  if (!card) return;

  const scene = card.parentElement;

  scene.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg)`;
  });

  scene.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.5s ease';
    card.style.transform = 'rotateY(0deg) rotateX(0deg)';
    setTimeout(() => { card.style.transition = 'transform 0.08s ease-out'; }, 500);
  });
})();
