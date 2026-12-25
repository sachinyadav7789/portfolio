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

// Interactive terminal
const replies = {
  help: 'Commands: about, skills, projects, resume, contact, clear',
  about: 'BCA student at St. Andrews Institute, aspiring web developer.',
  skills: 'HTML5, CSS3, Responsive Design, JavaScript (basic), Git & GitHub, VS Code',
  projects: [['CityByteHub', 'https://www.citybytehub.me/'], ['Lala Paneer Udyog', 'https://lalapaneerudyog.in']],
  resume: [['Open my resume (PDF)', 'Sachin_Yadav_Resume.pdf']],
  contact: [['GitHub', 'https://github.com/sachinyadav7789'], ['LinkedIn', 'https://www.linkedin.com/in/sachin-yadav-640244311']]
};
const out = document.querySelector('.term-out');
function line(text, cls) {
  const p = document.createElement('p');
  p.textContent = text; if (cls) p.className = cls;
  out.append(p); return p;
}
function run(cmd) {
  cmd = cmd.trim().toLowerCase();
  if (!cmd) return;
  if (cmd === 'clear') { out.textContent = ''; return; }
  line('$ ' + cmd, 'you');
  const r = Object.hasOwn(replies, cmd) ? replies[cmd] : 'Command not found. Try "help".';
  if (typeof r === 'string') line(r);
  else r.forEach(([label, url]) => {
    const a = document.createElement('a');
    a.textContent = label + ' ↗'; a.href = url; a.target = '_blank'; a.rel = 'noopener';
    line('').append(a);
  });
  out.scrollTop = out.scrollHeight;
}
$$('[data-cmd]').forEach(b => b.addEventListener('click', () => run(b.dataset.cmd)));
document.querySelector('.term-form').addEventListener('submit', e => {
  e.preventDefault(); const i = e.target.querySelector('input'); run(i.value); i.value = '';
});

// 3D tilt cards
if (!calm) $$('.project-card, .skill-card, .fact').forEach(c => {
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(700px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg) scale(1.03)`;
  });
  c.addEventListener('pointerleave', () => c.style.transform = '');
});

// Particle network jo mouse se judta hai
if (!calm) {
  const cv = document.getElementById('net'), g = cv.getContext('2d');
  const mouse = { x: -999, y: -999 };
  let dots = [];
  const size = () => {
    cv.width = innerWidth; cv.height = innerHeight;
    dots = Array.from({ length: Math.min(90, innerWidth / 16) }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      vx: Math.random() - 0.5, vy: Math.random() - 0.5
    }));
  };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  (function draw() {
    g.clearRect(0, 0, cv.width, cv.height);
    dots.forEach((d, i) => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > cv.width) d.vx *= -1;
      if (d.y < 0 || d.y > cv.height) d.vy *= -1;
      g.fillStyle = '#35f2d0'; g.fillRect(d.x, d.y, 2, 2);
      for (const o of [...dots.slice(i + 1), mouse]) {
        const dist = Math.hypot(d.x - o.x, d.y - o.y);
        if (dist < 130) {
          g.strokeStyle = `rgba(170,140,255,${1 - dist / 130})`;
          g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(o.x, o.y); g.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  })();
}
