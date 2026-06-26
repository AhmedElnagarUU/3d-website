const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let w, h;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.size = Math.random() * 3 + 1;
    this.speedY = -(Math.random() * 0.5 + 0.2);
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.4 + 0.1;
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = Math.random() * 0.02 + 0.01;
  }

  update(scrollY) {
    this.wobble += this.wobbleSpeed;
    this.x += this.speedX + Math.sin(this.wobble) * 0.3;
    this.y += this.speedY;

    const parallaxOffset = scrollY * 0.0001 * this.size;
    this.y -= parallaxOffset;

    if (this.y < -10 || this.x < -10 || this.x > w + 10) {
      this.y = h + 10;
      this.x = Math.random() * w;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(180, 230, 255, ${this.opacity})`;
    ctx.fill();

    if (this.size > 2) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(34, 211, 238, ${this.opacity * 0.15})`;
      ctx.fill();
    }
  }
}

function initParticles(count) {
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

let scrollY = 0;

function animateParticles() {
  ctx.clearRect(0, 0, w, h);
  particles.forEach((p) => {
    p.update(scrollY);
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

resize();
initParticles(80);
animateParticles();
window.addEventListener('resize', () => {
  resize();
  initParticles(80);
});

const layers = document.querySelectorAll('.parallax-layer, .coral-parallax');

window.addEventListener('scroll', () => {
  scrollY = window.scrollY;

  layers.forEach((layer) => {
    const speed = parseFloat(layer.dataset.speed || '0.3');
    const yPos = -(scrollY * speed);
    layer.style.transform = `translate3d(0, ${yPos}px, 0)`;
  });
}, { passive: true });

const animateEls = document.querySelectorAll('[data-animate]');
const animObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
);

animateEls.forEach((el) => animObserver.observe(el));

document.querySelectorAll('[data-tilt]').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -20;
    const rotateY = (x - 0.5) * 20;
    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  });
});

document.querySelectorAll('[data-magnetic]').forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });

  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0, 0)';
  });
});

let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollProgress = scrollY / (document.body.scrollHeight - window.innerHeight);
      document.querySelectorAll('.title-3d').forEach((title) => {
        title.style.textShadow = `
          0 1px 0 #0a3050,
          0 2px 0 #082840,
          0 3px 0 #062030,
          0 4px 0 #041820,
          0 5px 15px rgba(0,0,0,0.5),
          0 0 ${40 + scrollProgress * 30}px rgba(34, 211, 238, 0.4),
          0 0 ${80 + scrollProgress * 40}px rgba(34, 211, 238, 0.15)
        `;
      });
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

document.querySelectorAll('.scene-section a, .scroll-hint').forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
