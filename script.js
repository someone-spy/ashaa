const sparkleContainer = document.getElementById('sparkles');
const confettiContainer = document.getElementById('confetti');
const gift = document.getElementById('gift');
const openGiftButton = document.getElementById('openGift');
const surprise = document.getElementById('birthday-surprise');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createTwinkle() {
  const sparkle = document.createElement('span');
  const isHeart = Math.random() > 0.72;

  sparkle.className = isHeart ? 'heart' : 'sparkle';
  sparkle.textContent = isHeart ? '♡' : '';
  sparkle.style.left = `${Math.random() * 100}vw`;
  sparkle.style.top = `${Math.random() * 100}vh`;
  sparkle.style.animationDelay = `${Math.random() * 6}s`;
  sparkle.style.animationDuration = `${8 + Math.random() * 10}s`;

  if (isHeart) {
    sparkle.style.fontSize = `${1 + Math.random() * 1.2}rem`;
  }

  sparkleContainer.appendChild(sparkle);
  window.setTimeout(() => sparkle.remove(), 19000);
}

for (let index = 0; index < 30; index += 1) {
  createTwinkle();
}

window.setInterval(createTwinkle, 650);

function startCelebration() {
  const colors = ['#ff6fae', '#ffd166', '#d9b3ff', '#fff4f8', '#ff91bd', '#a7e8d2'];

  for (let index = 0; index < 110; index += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.setProperty('--confetti-color', colors[index % colors.length]);
    piece.style.setProperty('--confetti-drift', `${(Math.random() - 0.5) * 55}vw`);
    piece.style.setProperty('--confetti-spin', `${Math.random() * 1080 - 540}deg`);
    piece.style.setProperty('--fall-duration', `${2.6 + Math.random() * 2.4}s`);
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
    confettiContainer.appendChild(piece);
  }
}

function openBirthdayGift() {
  if (gift.getAttribute('aria-expanded') === 'true') {
    return;
  }

  gift.classList.add('open');
  gift.setAttribute('aria-expanded', 'true');
  gift.setAttribute('aria-label', 'Ashaa’s birthday gift is open');
  openGiftButton.hidden = true;
  surprise.hidden = false;
  requestAnimationFrame(() => surprise.classList.add('is-visible'));

  if (!reducedMotion) {
    startCelebration();
  }

  window.setTimeout(() => {
    surprise.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  }, 300);
}

gift.addEventListener('click', openBirthdayGift);
openGiftButton.addEventListener('click', openBirthdayGift);
