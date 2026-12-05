// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Reveal sections on scroll
const targets = document.querySelectorAll('.card, .kicker-title, .section-lead, .timeline li, .award, .pubs li, .places div, .principles div, .seek li, .quote, .diagram');
if ('IntersectionObserver' in window && !location.search.includes('static')) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  targets.forEach(t => { t.classList.add('reveal'); io.observe(t); });
}

document.getElementById('year').textContent = new Date().getFullYear();
