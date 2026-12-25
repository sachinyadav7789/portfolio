const $$ = s => document.querySelectorAll(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

// Scroll par sections aana
const io = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
}), { threshold: 0.12 });
$$('.reveal').forEach(el => io.observe(el));

// Progress bar aur active menu link
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.querySelector('.progress').style.transform = `scaleX(${scrollY / max})`;
  let current = 'home';
  $$('section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 3) current = s.id; });
  $$('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
}, { passive: true });

// Typing effect
const words = ['useful things', 'clean layouts', 'real projects', 'responsive sites'];
const typed = document.getElementById('typed');
let w = 0, n = words[0].length, del = true;
function type() {
  n += del ? -1 : 1;
  typed.textContent = words[w].slice(0, n);
  let wait = del ? 45 : 90;
  if (!del && n === words[w].length) { del = true; wait = 1600; }
  else if (del && n === 0) { del = false; w = (w + 1) % words.length; }
  setTimeout(type, wait);
}
if (!calm) {
  setTimeout(type, 2000);
  // Mouse ke saath 3D tilt
  const scene = document.querySelector('.scene');
  addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    scene.style.transform = `rotateY(${x * 35}deg) rotateX(${-y * 35}deg)`;
  });
}
// Cards par mouse glow
$$('.skill-card, .project-card').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', e.clientX - r.left + 'px');
  c.style.setProperty('--y', e.clientY - r.top + 'px');
}));
