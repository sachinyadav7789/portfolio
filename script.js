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

// 5 alag background: section ke saath badalte hain, button se bhi
if (!calm) {
  const cv = document.getElementById('net'), g = cv.getContext('2d');
  const names = ['Network', 'Space', 'Bubbles', 'Code rain', 'Waves'];
  const bySection = { home: 0, explore: 3, about: 2, resume: 4, skills: 1, projects: 0, contact: 4 };
  const mouse = { x: -999, y: -999 };
  let mode = 0, locked = false, dots = [], drops = [], t = 0;

  const size = () => {
    cv.width = innerWidth; cv.height = innerHeight;
    dots = Array.from({ length: Math.min(90, Math.floor(innerWidth / 16)) }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      vx: Math.random() - 0.5, vy: Math.random() - 0.5, r: Math.random() * 14 + 3
    }));
    drops = Array.from({ length: Math.ceil(cv.width / 24) }, () => Math.random() * cv.height);
  };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  const btn = document.createElement('button');
  btn.id = 'bgbtn'; btn.type = 'button';
  const setMode = m => { mode = m; btn.textContent = 'Background: ' + names[m]; };
  btn.addEventListener('click', () => { locked = true; setMode((mode + 1) % names.length); });
  document.body.append(btn); setMode(0);
  addEventListener('scroll', () => {
    if (locked) return;
    let id = 'home';
    $$('section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) id = s.id; });
    if (bySection[id] !== mode) setMode(bySection[id]);
  }, { passive: true });

  const stroke = (a, b, alpha) => {
    g.strokeStyle = `rgba(205,214,160,${alpha})`;
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
  };
  const draw = [
    () => dots.forEach((d, i) => {                       // Network
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > cv.width) d.vx *= -1;
      if (d.y < 0 || d.y > cv.height) d.vy *= -1;
      g.fillStyle = '#d9e2b0'; g.fillRect(d.x, d.y, 2, 2);
      for (const o of [...dots.slice(i + 1), mouse]) {
        const dist = Math.hypot(d.x - o.x, d.y - o.y);
        if (dist < 130) stroke(d, o, 1 - dist / 130);
      }
    }),
    () => dots.forEach(d => {                            // Space: taare bahar udte hain
      const cx = cv.width / 2, cy = cv.height / 2;
      const old = { x: d.x, y: d.y };
      d.x += (d.x - cx) * 0.012; d.y += (d.y - cy) * 0.012;
      stroke(old, { x: d.x + (d.x - cx) * 0.05, y: d.y + (d.y - cy) * 0.05 }, 0.9);
      if (d.x < 0 || d.x > cv.width || d.y < 0 || d.y > cv.height) {
        d.x = cx + (Math.random() - 0.5) * 300; d.y = cy + (Math.random() - 0.5) * 300;
      }
    }),
    () => dots.forEach((d, i) => {                       // Bubbles
      d.y -= d.r / 14; d.x += Math.sin(t + i) * 0.4;
      if (d.y < -d.r) d.y = cv.height + d.r;
      g.strokeStyle = i % 2 ? '#a3b56699' : '#d9e2b099';
      g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.stroke();
    }),
    () => drops.forEach((y, i) => {                      // Code rain
      g.font = '15px monospace';
      for (let k = 0; k < 10; k++) {
        g.fillStyle = `rgba(53,242,208,${0.55 - k * 0.05})`;
        g.fillText('01<>{}/;='[(i + k + Math.floor(t * 4)) % 9], i * 24, y - k * 18);
      }
      drops[i] = y > cv.height + 180 ? 0 : y + 2 + (i % 4);
    }),
    () => ['#a3b566', '#7f9148', '#cfd8a8', '#d9e2b0'].forEach((color, i) => { // Waves
      g.strokeStyle = color; g.beginPath();
      for (let x = 0; x <= cv.width; x += 10) {
        g.lineTo(x, cv.height * (0.45 + i * 0.13) + Math.sin(x / 160 + t + i) * 45);
      }
      g.stroke();
    })
  ];
  (function loop() {
    g.clearRect(0, 0, cv.width, cv.height);
    t += 0.02; draw[mode]();
    requestAnimationFrame(loop);
  })();
}
