// animations.js — Shared animation helpers

window.BirthdayAnimations = {

  // Confetti burst (used on wish page)
  launchConfetti(count = 80) {
    const container = document.getElementById('confettiContainer');
    if (!container) return;
    const colors = ['#4a7ab5','#f5c842','#f4b8c8','#a8c4e0','#ffffff','#ff9de2','#ffd700'];
    const shapes = ['🎊','🎉','⭐','💙','✨','🎈','💫'];

    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'confetti-piece';
        el.style.left = (10 + Math.random() * 80) + 'vw';
        el.style.top = '-20px';
        el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        el.style.fontSize = (12 + Math.random() * 16) + 'px';
        el.style.animationDuration = (2 + Math.random() * 3) + 's';
        el.style.animationDelay = (Math.random() * 1.5) + 's';
        container.appendChild(el);
        setTimeout(() => el.remove(), 6000);
      }, i * 30);
    }
  },

  // Rain drops (memories page)
  startRain(containerId, count = 40) {
    const container = document.getElementById(containerId);
    if (!container) return;

    function makeRaindrop() {
      const el = document.createElement('div');
      el.className = 'rain-drop';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.animationDuration = (2 + Math.random() * 3) + 's';
      el.style.animationDelay = Math.random() * 4 + 's';
      el.style.opacity = 0.3 + Math.random() * 0.5;
      el.style.height = (15 + Math.random() * 20) + 'px';
      container.appendChild(el);
    }

    for (let i = 0; i < count; i++) makeRaindrop();
  },

  // Floating hearts (memories page)
  startFloatingHearts(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const hearts = ['💙','🩵','💜','💗','💖','🫧'];
    function addHeart() {
      const el = document.createElement('div');
      el.className = 'heart-mem';
      el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.bottom = '0';
      el.style.fontSize = (12 + Math.random() * 20) + 'px';
      el.style.animationDuration = (5 + Math.random() * 6) + 's';
      el.style.animationDelay = Math.random() * 3 + 's';
      container.appendChild(el);
      setTimeout(() => el.remove(), 12000);
    }
    for (let i = 0; i < 12; i++) setTimeout(() => addHeart(), i * 600);
    setInterval(addHeart, 1500);
  },

  // Cork board stickers scatter
  scatterStickers() {
    const container = document.getElementById('corkStickers');
    if (!container) return;
    const stickers = [
      { emoji: '⭐', top: '5%',  left: '5%',  rot: '-15deg', size: '28px', delay: '0s' },
      { emoji: '✦', top: '8%',  left: '15%', rot: '10deg',  size: '20px', delay: '0.3s' },
      { emoji: '💙', top: '10%', right: '8%',  rot: '5deg',  size: '32px', delay: '0.1s' },
      { emoji: '⭐', top: '20%', right: '15%', rot: '-20deg',size: '24px', delay: '0.5s' },
      { emoji: '🌟', top: '30%', left: '3%',  rot: '8deg',  size: '30px', delay: '0.2s' },
      { emoji: '💙', bottom:'20%',left: '5%',  rot: '-10deg',size: '36px', delay: '0.4s' },
      { emoji: '✨', bottom:'10%',right:'5%',  rot: '15deg', size: '24px', delay: '0.6s' },
      { emoji: '⭐', bottom:'25%',right:'12%', rot: '-8deg', size: '28px', delay: '0.1s' },
    ];

    stickers.forEach((s, i) => {
      const el = document.createElement('div');
      el.className = 'cork-sticker';
      el.textContent = s.emoji;
      el.style.fontSize = s.size;
      el.style.top = s.top || 'auto';
      el.style.bottom = s.bottom || 'auto';
      el.style.left = s.left || 'auto';
      el.style.right = s.right || 'auto';
      el.style.transform = `rotate(${s.rot})`;
      el.style.animationDuration = (3 + i * 0.5) + 's';
      el.style.animationDelay = s.delay;
      container.appendChild(el);
    });
  },

  // Waveform animation
  animateWaveform(containerId, playing) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const bars = container.querySelectorAll('.waveform-bar');
    bars.forEach((bar, i) => {
      if (playing) {
        const h = 4 + Math.random() * 22;
        bar.style.height = h + 'px';
        bar.classList.add('active');
        bar.style.animationDelay = (i * 0.05) + 's';
      } else {
        bar.style.height = '6px';
        bar.classList.remove('active');
      }
    });
  }
};
