const me = {
  web3key: 'GMAIL_API',
  email: 'yes.himanshu07@gmail.com',
  github: 'https://github.com/Hima1234gh',
  linkedin: 'https://www.linkedin.com/in/himanshu-pawar-b197b220b'
};

const projects = [
  {
    name: 'Pyshell',
    tag: 'Shell',
    year: '2025',
    images: [
      '/Assets/Pyshell_1.png', 
      '/Assets/Pyshell_2.png'
    ],
    desc: 'A Bash-like Unix shell implemented in Python.\nPyShell is a lightweight Unix-style shell written in Python that mimics core Bash behavior.\nIt supports built-in commands, pipelines, redirection, environment variable expansion, command history with persistence, and tab completion using GNU Readline.\nThis project was built as a systems-level learning exercise, inspired by the Codecrafters Shell Challenge.',
    highlights: [
      'Command parsing with shlex',
      'Execution of external commands via subprocess',
      'Built-in command support',
      'Environment variable expansion ($VAR, ${VAR})'
    ],
    stack: ['Python', 'Shell'],
    github: 'https://github.com/Hima1234gh/Basic-Shell-Using-Python'
  },
  {
    name: 'Web Scraper',
    tag: 'Web Scraping',
    year: '2025',
    images: [
      '/Assets/webscrapper_3.png',
      '/Assets/webscrapper_2.png',
      '/Assets/webscrapper_1.png'

    ], 
    desc: 'An interactive full-stack web scraping tool built with Python (Flask), BeautifulSoup, and modern HTML/CSS/JavaScript.',
    highlights: [
      'Fetches all HTML tags present on a webpage',
      'Automatically lists associated class names',
      'Dropdown-based tag and class selection',
      'One-click scraping with live results'
    ],
    stack: ['Python', 'BeautifulSoup', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Hima1234gh/webscraper'
  }
];
const achievements = [
  {
    badge: 'Hackathon',
    year: '2026',
    title: 'Smart India Hackathon — Team Leader',
    org: 'Team Catalytes',
    desc: 'Nominated Team Leader coordinating project ideation, dashboard management, and presentations for SIH 2026.',
    cert: '' // optional image path or URL
  },
  {
    badge: 'Open Source',
    year: '2026',
    title: 'Campus Lead & Contributor',
    org: 'Open Source Connect Global 2026',
    desc: 'Official Campus Lead onboarding contributors and tracking tasks on NexFellow.',
    cert: '/Assets/osgc.png' // PDFs or external links work too
  },
  {
    badge: 'Internship',
    year: '2025–26',
    title: 'ML & Python Developer Intern',
    org: 'Cognifyz Technologies',
    desc: 'Worked on AI-driven tasks, data models, web scraping with BeautifulSoup, and Django/Flask apps.',
    cert: '' // no button shown when empty
  },
  {
  badge: 'Leadership',
  year: '2026',
  title: 'Advisory Committee Member',
  org: 'STACS, SITRC Nashik',
  desc: 'Serve on the Advisory Committee of STACS, the Computer Science student forum.',
  cert: ''
}
];

const quotes = [
  [
    'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nYou have a right only to perform your duty/action, never to its fruits.',
    'Bhagavad Gita'
  ],
    [
  'यस्य नास्ति स्वयं प्रज्ञा शास्त्रं तस्य करोति किम्।\nलोचनाभ्यां विहीनस्य दर्पणः किं करिष्यति॥\nWhat can scripture do for one with no wisdom of their own? What can a mirror do for the blind?',
  'Chanakya Niti'
]
];

const readings = [
  ['Ashtadhyayi', 'How concise, rule-based formal grammar encodes complex linguistic structure.'],
  ['Bhagavad Gita', 'Do your work, not what society expects.'],
  ['The Hidden Hindus Trilogy', 'We all have a purpose in our life.'],
  ['Jnana Yoga by Swami Vivekananda', 'If there is an infinity, it can only be one.'],
  ['Samsara: Enter the Valley of the Gods', "Reality is not the one you are seeing; it's the one you are experiencing."]
];

const $ = id => document.getElementById(id);
const colors = [['#ffd400', '#111'], ['#ff5230', '#111'], ['#2340e8', '#fff'], ['#5be08a', '#111']];

// Dynamic copyright year
$('year').textContent = new Date().getFullYear();

// Sliding Theme Toggle with persistence
const root = document.documentElement;
let savedTheme = null;
try { savedTheme = localStorage.getItem('hp-theme'); } catch (e) {}
if (savedTheme) root.setAttribute('data-theme', savedTheme);

function syncThemeSwitch() {
  const isDark = root.getAttribute('data-theme') === 'dark' ||
    (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
  $('themeBtn').setAttribute('aria-checked', String(isDark));
}
syncThemeSwitch();

$('themeBtn').onclick = () => {
  const isDark = root.getAttribute('data-theme') === 'dark' ||
    (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
  const next = isDark ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('hp-theme', next); } catch (e) {}
  syncThemeSwitch();
};

// Mobile menu toggle
const menuBtn = $('menuBtn'), navLinks = $('navLinks');
function closeMenu() {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = 'Menu ☰';
}

menuBtn.onclick = e => {
  e.stopPropagation();
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Close ✕' : 'Menu ☰';
};

navLinks.querySelectorAll('a').forEach(a => a.onclick = closeMenu);
if ($('logoLink')) $('logoLink').onclick = closeMenu;

document.addEventListener('click', e => {
  if (!navLinks.contains(e.target) && e.target !== menuBtn) closeMenu();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});

const link = (text, href, external = true) => {
  const a = document.createElement('a');
  a.className = 'btn';
  a.textContent = text;
  a.href = href;
  if (external) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
};

function spine(shelf, label, i, cls, fn) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'spine ' + cls;
  b.textContent = label;
  [b.style.background, b.style.color] = colors[i % colors.length];
  b.onclick = fn;
  $(shelf).append(b);
}

// Upgraded StPageFlip Book Engine
const d = $('book');
let pageFlip = null;

function openBook(p, i) {
  const [bg, fg] = colors[i % colors.length];
  if (pageFlip) { pageFlip.destroy(); pageFlip = null; }

  const isMobile = window.innerWidth < 760;
  const pageW = isMobile
    ? Math.min(440, Math.floor(window.innerWidth * 0.92))
    : Math.min(520, Math.floor((window.innerWidth * 0.92) / 2));
  const pageH = isMobile
    ? Math.min(620, Math.floor(window.innerHeight * 0.74))
    : Math.min(660, Math.floor(window.innerHeight * 0.78));

  const imagePages = (p.images || []).map((src, idx) => `
    <div class="st-page">
      <div>
        <span class="page-kicker">Preview ${idx + 1} / ${p.images.length}</span>
        <h3>${p.name}</h3>
        <button type="button" class="book-zoom" aria-label="Zoom screenshot ${idx + 1}">
  <img class="book-preview" src="${src}" alt="${p.name} screenshot ${idx + 1}">
</button>
      </div>
      <div class="page-foot"><span>${p.name}</span><span>Img ${idx + 1}</span></div>
    </div>
  `).join('');

  $('flipMount').innerHTML = `
    <div id="flipBook">
      <div class="st-page cover" data-density="hard" style="background:${bg};color:${fg}">
        <span class="cover-badge">${p.tag} · ${p.year}</span>
        <h3 class="cover-title">${p.name}</h3>
        <div class="cover-hint">Drag corner or click Next →</div>
      </div>

      <div class="st-page">
        <div>
          <span class="page-kicker">01 / Overview</span>
          <h3>${p.name}</h3>
          <p style="white-space:pre-line">${p.desc}</p>
        </div>
        <div class="page-foot"><span>${p.name}</span><span>Page 1</span></div>
      </div>

      <div class="st-page">
        <div>
          <span class="page-kicker">02 / Highlights</span>
          <h3>Key Components</h3>
          <ul class="st-list">
            ${p.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>
        </div>
        <div class="page-foot"><span>${p.name}</span><span>Page 2</span></div>
      </div>

      <div class="st-page">
        <div>
          <span class="page-kicker">03 / Toolkit</span>
          <h3>Stack Used</h3>
          <p>Core technologies and concepts powering this project:</p>
          <ul class="st-chips">
            ${p.stack.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>
        <div class="page-foot"><span>${p.name}</span><span>Page 3</span></div>
      </div>

      ${imagePages}

      <div class="st-page">
        <div>
          <span class="page-kicker">Source</span>
          <h3>Explore the Code</h3>
          <p>Check out the full repository on GitHub or reach out to discuss this project.</p>
          <p style="margin-top:20px"><a class="btn" href="${p.github}" target="_blank" rel="noopener">View on GitHub ↗</a></p>
        </div>
        <div class="page-foot"><span>${p.name}</span><span>GitHub</span></div>
      </div>

      <div class="st-page cover" data-density="hard" style="background:${bg};color:${fg}">
        <span class="cover-badge">End of Book</span>
        <h3 class="cover-title" style="font-size:1.5rem">Himanshu Pawar</h3>
        <div class="cover-hint">Click Close or press Esc</div>
      </div>
    </div>
  `;

  d.showModal();
  requestAnimationFrame(() => {
    pageFlip = new St.PageFlip($('flipBook'), {
      width: pageW,
      height: pageH,
      size: 'fixed',
      drawShadow: true,
      maxShadowOpacity: 0.55,
      flippingTime: 650,
      showCover: true,
      usePortrait: isMobile,
      mobileScrollSupport: false
    });
    pageFlip.loadFromHTML(document.querySelectorAll('#flipBook .st-page'));
   document.querySelectorAll('#flipBook .book-zoom').forEach(btn => {
  btn.onclick = () => {
    $('zoomedImg').src = btn.querySelector('img').src;
    $('imgZoom').showModal();
  };
});
});
    const updateCount = () => {
      const idx = pageFlip.getCurrentPageIndex(), total = pageFlip.getPageCount();
      $('flipCount').textContent = idx === 0 ? 'Cover' : idx >= total - 1 ? 'Back Cover' : `Page ${idx} of ${total - 2}`;
    };
    pageFlip.on('flip', updateCount);
    updateCount();
  }

projects.forEach((p, i) => spine('shelf', p.name, i, '', () => openBook(p, i)));

const shut = () => {
  d.close();
  if (pageFlip) { pageFlip.destroy(); pageFlip = null; }
};
$('shut').onclick = shut;
$('flipPrev').onclick = () => pageFlip && pageFlip.flipPrev();
$('flipNext').onclick = () => pageFlip && pageFlip.flipNext();
d.addEventListener('cancel', e => { e.preventDefault(); shut(); });

// Readings shelf
readings.forEach(([t, n], i) => spine('reads', t, i + 1, 'thin', () => $('note').textContent = t + ': ' + n));

// Quotes reader
let k = 0;
function show(n) {
  k = (n + quotes.length) % quotes.length;
  $('q').textContent = '“' + quotes[k][0] + '”';
  $('by').textContent = quotes[k][1] || '';
  $('count').textContent = (k + 1) + ' of ' + quotes.length;
  $('quote').className = 'box ' + ['r', 'y', 'b'][k % 3];
}
$('prev').onclick = () => show(k - 1);
$('next').onclick = () => show(k + 1);
$('rand').onclick = () => show(k + 1 + Math.floor(Math.random() * (quotes.length - 1)));
let x = 0;
$('quote').ontouchstart = e => x = e.touches[0].clientX;
$('quote').ontouchend = e => {
  const m = e.changedTouches[0].clientX - x;
  if (Math.abs(m) > 50) show(k + (m < 0 ? 1 : -1));
};
show(0);

// Direct clickable Email, Phone, and GitHub links
$('links').append(link(me.email, 'mailto:' + me.email, false));
if (me.phone) $('links').append(link(me.phone, 'tel:' + me.phone.replace(/\s+/g, ''), false));
$('links').append(link('GitHub ↗', me.github, true));
if (me.linkedin) $('links').append(link('LinkedIn ↗', me.linkedin, true));

// Contact form validation with error & success messages
const statusEl = $('status');
function setStatus(msg, type) {
  statusEl.textContent = msg;
  statusEl.className = type;
}
function validate() {
  let ok = true;
  ['who', 'fromEmail', 'msg'].forEach(id => $(id).classList.remove('error'));
  if (!$('who').value.trim()) { $('who').classList.add('error'); ok = false; }
  const em = $('fromEmail').value.trim();
  if (!em || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { $('fromEmail').classList.add('error'); ok = false; }
  if (!$('msg').value.trim()) { $('msg').classList.add('error'); ok = false; }
  if (!ok) setStatus('Please enter a valid name, email address, and message.', 'err');
  return ok;
}
const formatBody = () => `${$('msg').value.trim()}\n\nFrom: ${$('who').value.trim()} (${$('fromEmail').value.trim()})`;

$('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) return;
  location.href = `mailto:${me.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${encodeURIComponent(formatBody())}`;
  setStatus('Opening your email app. Message ready to send.', 'ok');
});
$('copy').onclick = () => {
  if (!validate()) return;
  navigator.clipboard.writeText(formatBody()).then(
    () => setStatus('Message copied to clipboard.', 'ok'),
    () => setStatus('Couldn’t copy automatically. Please select and copy the text.', 'err')
  );
};

const badgeColors = ['#ffd400', '#5be08a', '#ff5230', '#a9bcff'];
achievements.forEach((a, i) => {
  const card = document.createElement('article');
  card.className = 'ach-card';

  const isImg = a.cert && /\.(png|jpe?g|webp|gif)$/i.test(a.cert);
  const certBtn = a.cert
    ? isImg
      ? `<button type="button" class="btn cert-btn" data-src="${a.cert}">View Certificate ↗</button>`
      : `<a class="btn cert-btn" href="${a.cert}" target="_blank" rel="noopener">View Certificate ↗</a>`
    : '';

  card.innerHTML = `
    <div class="ach-meta">
      <span class="ach-badge" style="background:${badgeColors[i % badgeColors.length]}">${a.badge}</span>
      <span>${a.year}</span>
    </div>
    <div>
      <h3>${a.title}</h3>
      <p style="font-weight:700;margin-top:4px;opacity:0.8">${a.org}</p>
    </div>
    <p>${a.desc}</p>
    ${certBtn}
  `;

  if (isImg) {
    card.querySelector('.cert-btn').onclick = () => {
      $('zoomedImg').src = a.cert;
      $('imgZoom').showModal();
    };
  }

  $('achGrid').append(card);
});
