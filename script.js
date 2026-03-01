/* ═══════════════════════════════════════════════
   SECTION NAVIGATION
═══════════════════════════════════════════════ */
const sections = ['hero', 'about', 'skills', 'stats', 'contact', 'footer'];
const navBtn = document.getElementById('nav-btn');
const iconDown = document.getElementById('nav-icon-down');
const iconUp = document.getElementById('nav-icon-up');

function getCurrentSectionIndex() {
  const scrollY = window.scrollY + window.innerHeight / 2;
  let current = 0;
  sections.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) current = i;
  });
  return current;
}

function isNearBottom() {
  return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80;
}

navBtn.addEventListener('click', () => {
  if (isNearBottom()) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    const idx = getCurrentSectionIndex();
    const next = Math.min(idx + 1, sections.length - 1);
    const el = document.getElementById(sections[next]);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
});

window.addEventListener('scroll', () => {
  const atBottom = isNearBottom();
  iconDown.style.display = atBottom ? 'none' : 'block';
  iconUp.style.display = atBottom ? 'block' : 'none';
}, { passive: true });

const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = el.style.width;
      el.style.width = '0';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => { el.style.width = target; });
      });
      skillObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

function animateCounter(el, target, duration = 1800) {
  let start = null;
  const startVal = 0;
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function step(timestamp) {
    if (!start) start = timestamp;
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const current = Math.round(startVal + (target - startVal) * easeOut(progress));
    el.textContent = current.toLocaleString('pt-BR');
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString('pt-BR');
  }
  requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.4 });

statNums.forEach(n => statObserver.observe(n));

const navLinks = document.querySelectorAll('.nav-links a');
const sectionEls = sections.map(id => document.getElementById(id)).filter(Boolean);

function updateActiveLink() {
  const scrollY = window.scrollY + 100;
  let active = sectionEls[0];
  sectionEls.forEach(el => { if (el.offsetTop <= scrollY) active = el; });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + active.id);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

const style = document.createElement('style');
style.textContent = `
  .fade-in { opacity: 0; transform: translateY(30px); transition: opacity .7s ease, transform .7s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }
  .nav-links a.active { color: var(--text) !important; }
  .nav-links a.active::after { width: 100% !important; }
`;
document.head.appendChild(style);

const fadeEls = [...document.querySelectorAll('.skill-card, .stat-card, .contact-card, .about-card')];
fadeEls.forEach(el => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => fadeObserver.observe(el));
