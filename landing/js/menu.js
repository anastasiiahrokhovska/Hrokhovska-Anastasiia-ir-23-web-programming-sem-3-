// Hamburger menu
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

const toggleMenu = (isOpen) => {
  burger.classList.toggle('burger--open', isOpen);
  nav.classList.toggle('nav--open', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
};

burger.addEventListener('click', () => {
  toggleMenu(!nav.classList.contains('nav--open'));
});

nav.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Reveal sections on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
