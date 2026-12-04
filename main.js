const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

function setHeader() { header.classList.toggle('is-scrolled', window.scrollY > 32); }
setHeader(); window.addEventListener('scroll', setHeader, { passive: true });

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  navLinks.classList.toggle('is-open', !open);
  document.body.style.overflow = open ? '' : 'hidden';
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false'); navLinks.classList.remove('is-open'); document.body.style.overflow = '';
}));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealElements = document.querySelectorAll('.reveal');
if (reducedMotion) revealElements.forEach(el => el.classList.add('is-visible'));
else {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  revealElements.forEach(el => observer.observe(el));
  const parallaxItems = document.querySelectorAll('[data-parallax]');
  window.addEventListener('scroll', () => requestAnimationFrame(() => {
    parallaxItems.forEach(el => {
      const rect = el.parentElement.getBoundingClientRect();
      const amount = Number(el.dataset.parallax) * (window.innerHeight - rect.top);
      el.style.transform = `translate3d(0, ${amount}px, 0)`;
    });
  }), { passive: true });
}

const quotes = [
  ['“The kind of restaurant that makes you forget to check the time. Every course was precise, surprising and deeply satisfying.”', '— Eliana R., New York'],
  ['“A rare room: completely composed, yet somehow warm. The menu has real point of view.”', '— Julien M., Paris'],
  ['“The hospitality was as memorable as the cooking. We are already planning our return.”', '— Sofia L., London']
];
let quoteIndex = 0;
const quoteText = document.querySelector('#quote-text'); const quoteAuthor = document.querySelector('#quote-author'); const quoteCount = document.querySelector('#quote-count');
function updateQuote(direction) { quoteIndex = (quoteIndex + direction + quotes.length) % quotes.length; quoteText.textContent = quotes[quoteIndex][0]; quoteAuthor.textContent = quotes[quoteIndex][1]; quoteCount.textContent = `${String(quoteIndex + 1).padStart(2, '0')} / 03`; }
document.querySelectorAll('[data-quote]').forEach(button => button.addEventListener('click', () => updateQuote(button.dataset.quote === 'next' ? 1 : -1)));
