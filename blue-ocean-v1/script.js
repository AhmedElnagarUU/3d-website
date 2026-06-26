document.querySelectorAll('.scroll-cta').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(btn.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

sections.forEach((section) => {
  section.style.opacity = '0';
  section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  section.style.transform = 'translateY(30px)';
  observer.observe(section);
});

const style = document.createElement('style');
style.textContent = '.section.visible { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);

document.querySelector('.hero').classList.add('visible');
document.querySelector('.hero').style.opacity = '1';
document.querySelector('.hero').style.transform = 'translateY(0)';
