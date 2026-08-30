const intro = document.querySelector('#intro');
const show = document.querySelector('#show');
const ending = document.querySelector('#ending');

const music = document.querySelector('#music');
const photo = document.querySelector('#photo');
const caption = document.querySelector('#caption');
const count = document.querySelector('#count');
const progress = document.querySelector('#progress');
const card = document.querySelector('#slideCard');
const dots = document.querySelector('#dots');

let media, index = 0, busy = false, touchY = 0, autoTimer;
const duration = 10500;

async function load() {
  media = await fetch('/api/media').then(r => r.json());

  if (media.song) {
    music.src = '/uploads/' + encodeURIComponent(media.song);
  }
}

function makeDots() {
  dots.innerHTML = '';

  media.photos.forEach((_, i) => {
    const d = document.createElement('i');

    if (i === index) d.className = 'on';

    dots.append(d);
  });
}

function setSlide(i, dir = 1) {
  const p = media.photos[i];

  busy = true;

  card.classList.remove('enter-up', 'enter-down', 'kenburns');
  card.classList.add(dir > 0 ? 'exit-up' : 'exit-down');

  setTimeout(() => {
    photo.src = '/uploads/' + encodeURIComponent(p.file);
    caption.textContent = p.caption;

    count.textContent =
      `Memory ${String(i + 1).padStart(2, '0')} — ` +
      `${String(media.photos.length).padStart(2, '0')}`;

    progress.style.width =
      `${((i + 1) / media.photos.length) * 100}%`;

    makeDots();

    card.classList.remove('exit-up', 'exit-down');
    card.classList.add(
      dir > 0 ? 'enter-up' : 'enter-down',
      'kenburns'
    );

    setTimeout(() => {
      card.classList.remove('enter-up', 'enter-down');
      busy = false;
    }, 560);
  }, 230);
}

function next() {
  if (busy) return;

  if (index >= media.photos.length - 1) {
    finish();
    return;
  }

  index++;
  setSlide(index, 1);
  schedule();
}

function prev() {
  if (busy || index === 0) return;

  index--;
  setSlide(index, -1);
  schedule();
}

function schedule() {
  clearTimeout(autoTimer);
  autoTimer = setTimeout(next, duration);
}

function finish() {
  clearTimeout(autoTimer);

  show.classList.remove('active');
  ending.classList.add('active');

  progress.style.width = '100%';
  window.scrollTo(0, 0);
}

function begin() {
  if (!media?.photos?.length) return;

  intro.classList.remove('active');
  show.classList.add('active');

  index = 0;
  setSlide(0, 1);

  try {
    music.play();
  } catch (e) {}

  schedule();
}

document.querySelector('#startBtn').onclick = begin;

document.querySelector('#replayBtn').onclick = () => {
  ending.classList.remove('active');
  intro.classList.add('active');

  music.pause();
  music.currentTime = 0;

  clearTimeout(autoTimer);

  index = 0;
  progress.style.width = '0';
};

/* Swipe HP */
show.addEventListener(
  'touchstart',
  e => {
    touchY = e.touches[0].clientY;
  },
  { passive: true }
);

show.addEventListener(
  'touchend',
  e => {
    const dy = e.changedTouches[0].clientY - touchY;

    if (Math.abs(dy) < 45) return;

    dy < 0 ? next() : prev();
  },
  { passive: true }
);

/* Scroll mouse */
show.addEventListener(
  'wheel',
  e => {
    if (Math.abs(e.deltaY) < 18) return;

    e.preventDefault();

    e.deltaY > 0 ? next() : prev();
  },
  { passive: false }
);

/* Keyboard */
window.addEventListener('keydown', e => {
  if (!show.classList.contains('active')) return;

  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next();

  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') prev();
});

/* Kelopak bunga animasi */
for (let i = 0; i < 26; i++) {
  const p = document.createElement('span');

  p.style.setProperty('--x', Math.random() * 100 + '%');
  p.style.setProperty('--d', 8 + Math.random() * 10 + 's');
  p.style.setProperty('--delay', -Math.random() * 15 + 's');

  document.querySelector('#petals').append(p);
}

load().catch(() => {
  caption.textContent = 'Memories are getting ready…';
});
