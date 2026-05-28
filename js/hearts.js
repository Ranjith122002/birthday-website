// hearts.js — Floating hearts & stars background animations

(function () {
  // ---- Floating Hearts ----
  const heartsContainer = document.getElementById('heartsContainer');
  if (heartsContainer) {
    const heartEmojis = ['💙', '💙', '💙', '🩵', '💙', '✨', '⭐', '💫'];
    let heartCount = 0;
    const maxHearts = 18;

    function createHeart() {
      if (heartCount >= maxHearts) return;
      const el = document.createElement('div');
      el.className = 'heart-particle';
      el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.fontSize = (10 + Math.random() * 18) + 'px';
      const duration = 6 + Math.random() * 8;
      el.style.animationDuration = duration + 's';
      el.style.animationDelay = Math.random() * 3 + 's';
      el.style.opacity = '0';
      heartsContainer.appendChild(el);
      heartCount++;

      setTimeout(() => {
        el.remove();
        heartCount--;
      }, (duration + 3) * 1000);
    }

    // Initial batch
    for (let i = 0; i < 10; i++) {
      setTimeout(() => createHeart(), i * 400);
    }
    setInterval(createHeart, 1200);
  }

  // ---- Twinkling Stars ----
  const starsContainer = document.getElementById('starsContainer');
  if (starsContainer) {
    for (let i = 0; i < 60; i++) {
      const star = document.createElement('div');
      star.className = 'star-dot';
      star.style.left = Math.random() * 100 + 'vw';
      star.style.top = Math.random() * 100 + 'vh';
      const size = 1 + Math.random() * 3;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.opacity = 0.2 + Math.random() * 0.8;
      star.style.animationDuration = (2 + Math.random() * 4) + 's';
      star.style.animationDelay = Math.random() * 4 + 's';
      starsContainer.appendChild(star);
    }
  }
})();
