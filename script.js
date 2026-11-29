/* ======== EDIT YOUR LINKS HERE ======== */
const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const LINKS = [
  { label: "Instagram", url: "https://www.instagram.com/ssk_breeze/", color: "#f472b6",
    svg: `<svg viewBox="0 0 24 24" ${S}><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>` },
  { label: "X (Twitter)", url: "https://x.com/sskbreeze", color: "#e5e7eb",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.2 8.2L23.3 22h-6.6l-5.2-6.8L5.5 22H2.4l7.7-8.8L1.8 2h6.8l4.7 6.2L18.9 2zm-1.2 18h1.8L7.4 3.9H5.5L17.7 20z"/></svg>` },
  { label: "Discord", url: "https://discord.com/users/1466479181251739844", color: "#7c8cff",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>` },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ssk-breeze", color: "#38bdf8",
    svg: `<svg viewBox="0 0 24 24" ${S}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>` },
  { label: "GitHub", url: "https://github.com/ssk0breeze", color: "#a78bfa",
    svg: `<svg viewBox="0 0 24 24" ${S}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>` }
];
/* ====================================== */

const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

// Social icons
const box = document.getElementById('social');
LINKS.forEach((l, i) => {
  const a = document.createElement('a');
  a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', l.label); a.dataset.label = l.label;
  a.style.setProperty('--c', l.color); a.style.setProperty('--i', i);
  a.innerHTML = l.svg;
  box.appendChild(a);
});

// Typing tagline
(function () {
  const el = document.getElementById('tag'), t = el.dataset.text;
  if (reduce) { el.textContent = t; return; }
  let i = 0;
  setTimeout(function type() { el.textContent = t.slice(0, ++i); if (i < t.length) setTimeout(type, 55); }, 700);
})();

// Card tilt + moving light that follows the mouse
(function () {
  const card = document.getElementById('card');
  if (reduce || !matchMedia('(hover:hover)').matches) return;
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--mx', x * 100 + '%'); card.style.setProperty('--my', y * 100 + '%');
    card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
})();

// Background video + sound.
// Tries sound first; browsers usually block that until the first tap, so it falls back to
// muted autoplay and turns the sound on at the visitor's first tap/click/key press.
(function () {
  const v = document.getElementById('bgVideo'), btn = document.getElementById('sound'), hint = document.getElementById('hint');
  const ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  const OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/></svg>';
  if (reduce) { btn.hidden = true; return; }
  function paint() {
    btn.innerHTML = v.muted ? OFF : ON;
    btn.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off');
    hint.hidden = !v.muted || hint.dataset.done === '1';
  }
  function soundOn() { v.muted = false; v.volume = 1; if (v.paused) v.play().catch(() => {}); hint.dataset.done = '1'; paint(); }
  function arm() {
    const ev = ['pointerdown', 'keydown', 'touchend'];
    const go = e => { if (btn.contains(e.target)) return; ev.forEach(t => document.removeEventListener(t, go, true)); soundOn(); };
    ev.forEach(t => document.addEventListener(t, go, true));
  }
  btn.addEventListener('click', () => { if (v.muted) soundOn(); else { v.muted = true; hint.dataset.done = '1'; paint(); } });

  v.muted = false;
  v.play().then(paint).catch(() => { v.muted = true; v.play().catch(() => {}); paint(); arm(); });
})();
