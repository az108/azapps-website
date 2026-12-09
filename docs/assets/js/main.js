// AZ Apps Labs – page behaviour
import { initScene } from './scene.js';

const root = document.documentElement;
const body = document.body;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// remember the chosen language (only stored in this browser)
document.querySelectorAll('[data-setlang]').forEach(a => a.addEventListener('click', () => {
  try { localStorage.setItem('lang', a.dataset.setlang); } catch (e) {}
}));

// header background after scrolling
const header = document.querySelector('.site-header');
const onScroll = () => header && header.classList.toggle('scrolled', scrollY > 24);
onScroll(); addEventListener('scroll', onScroll, { passive: true });

// 3D scene
const canvas = document.getElementById('scene');
if (canvas) {
  initScene({
    canvas,
    icon: body.dataset.icon,
    color: getComputedStyle(root).getPropertyValue('--accent').trim(),
    color2: getComputedStyle(root).getPropertyValue('--accent2').trim(),
    mode: body.dataset.mode || 'home',
  }).catch(() => root.classList.add('no-webgl'));
}

// home: scroll story steps
const story = document.querySelector('.story');
if (story && !reduce) {
  const steps = [...story.querySelectorAll('.step')];
  const bars = [...story.querySelectorAll('.progress i')];
  const update = () => {
    const total = story.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, scrollY / Math.max(1, total)));
    const seg = 1 / steps.length;
    steps.forEach((el, i) => {
      const local = (p - i * seg) / seg;           // 0..1 inside this step
      let o = 1;
      if (i > 0) o = Math.min(o, Math.max(0, (local + 0.05) / 0.25));
      if (i < steps.length - 1) o = Math.min(o, Math.max(0, (1 - local - 0.05) / 0.25));
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
      const shift = (1 - o) * (local < 0.5 ? 30 : -30);
      el.style.translate = `0 ${shift.toFixed(1)}px`;
    });
    const active = Math.min(steps.length - 1, Math.floor(p * steps.length));
    bars.forEach((b, i) => b.classList.toggle('on', i === active));
  };
  update(); addEventListener('scroll', update, { passive: true }); addEventListener('resize', update);
}

// reveal on scroll
const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { rootMargin: '0px 0px -8% 0px' }) : null;
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  io ? io.observe(el) : el.classList.add('in');
});

// app cards: light follows the pointer, slight tilt
if (!reduce && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.app-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`); card.style.setProperty('--my', `${y * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 7}deg)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

// gallery tabs
document.querySelectorAll('.gallery-tabs').forEach(tabs => {
  const buttons = [...tabs.querySelectorAll('button')];
  const select = b => buttons.forEach(x => {
    const on = x === b;
    x.setAttribute('aria-selected', on);
    x.tabIndex = on ? 0 : -1;
    document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
  });
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => select(b));
    b.addEventListener('keydown', e => {
      const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!n) return;
      e.preventDefault();
      const next = buttons[(i + n + buttons.length) % buttons.length];
      select(next); next.focus();
    });
  });
});

// lightbox for screenshots
const dlg = document.querySelector('dialog.lightbox');
if (dlg) {
  const img = dlg.querySelector('img');
  document.querySelectorAll('.gallery button').forEach(b => b.addEventListener('click', () => {
    const i = b.querySelector('img');
    img.src = i.src; img.alt = i.alt;
    dlg.showModal();
  }));
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('button')) dlg.close(); });
}
