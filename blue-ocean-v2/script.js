class SmoothScroll {
  constructor(wrapper, content) {
    this.wrapper = wrapper;
    this.content = content;
    this.current = 0;
    this.target = 0;
    this.ease = 0.08;
    this.maxScroll = 0;
    this.isRunning = true;

    this.onWheel = this.onWheel.bind(this);
    this.onTouchStart = this.onTouchStart.bind(this);
    this.onTouchMove = this.onTouchMove.bind(this);
    this.animate = this.animate.bind(this);

    this.touchStartY = 0;
    this.touchDelta = 0;

    window.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('touchstart', this.onTouchStart, { passive: true });
    window.addEventListener('touchmove', this.onTouchMove, { passive: false });
    window.addEventListener('resize', () => this.updateBounds());

    this.updateBounds();
    requestAnimationFrame(this.animate);
  }

  updateBounds() {
    this.maxScroll = this.content.scrollHeight - this.wrapper.clientHeight;
  }

  onWheel(e) {
    e.preventDefault();
    this.target += e.deltaY;
    this.target = Math.max(0, Math.min(this.target, this.maxScroll));
  }

  onTouchStart(e) {
    this.touchStartY = e.touches[0].clientY;
    this.touchDelta = 0;
  }

  onTouchMove(e) {
    const y = e.touches[0].clientY;
    this.touchDelta = this.touchStartY - y;
    this.touchStartY = y;
    this.target += this.touchDelta * 1.5;
    this.target = Math.max(0, Math.min(this.target, this.maxScroll));
    e.preventDefault();
  }

  scrollTo(y) {
    this.target = Math.max(0, Math.min(y, this.maxScroll));
  }

  animate() {
    this.current += (this.target - this.current) * this.ease;
    if (Math.abs(this.target - this.current) < 0.5) {
      this.current = this.target;
    }
    this.content.style.transform = `translate3d(0, ${-this.current}px, 0)`;
    window.dispatchEvent(new CustomEvent('smoothscroll', { detail: { scroll: this.current } }));
    requestAnimationFrame(this.animate);
  }
}

const wrapper = document.getElementById('smooth-wrapper');
const content = document.getElementById('smooth-content');
const scroller = new SmoothScroll(wrapper, content);

document.querySelectorAll('.nav-dot').forEach((dot) => {
  dot.addEventListener('click', (e) => {
    e.preventDefault();
    const id = dot.getAttribute('href').slice(1);
    const section = document.getElementById(id);
    if (section) {
      const top = section.offsetTop;
      scroller.scrollTo(top);
    }
  });
});

const revealEls = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-scale');
const revealed = new Set();

function checkReveals(scrollY) {
  const viewH = window.innerHeight;

  revealEls.forEach((el) => {
    if (revealed.has(el)) return;
    const rect = el.getBoundingClientRect();
    const elTop = rect.top;
    const delay = parseInt(el.dataset.delay || '0', 10);

    if (elTop < viewH * 0.85) {
      setTimeout(() => {
        el.classList.add('visible');
        revealed.add(el);
      }, delay);
    }
  });

  const sections = document.querySelectorAll('[data-section]');
  const dots = document.querySelectorAll('.nav-dot');
  let activeId = 'hero';

  sections.forEach((section) => {
    const top = section.offsetTop - scrollY;
    if (top <= viewH * 0.5) {
      activeId = section.id;
    }
  });

  dots.forEach((dot) => {
    dot.classList.toggle('active', dot.dataset.section === activeId);
  });
}

window.addEventListener('smoothscroll', (e) => {
  checkReveals(e.detail.scroll);
});

checkReveals(0);
document.querySelectorAll('.hero .reveal, .hero .reveal-scale').forEach((el) => {
  const delay = parseInt(el.dataset.delay || '0', 10);
  setTimeout(() => {
    el.classList.add('visible');
    revealed.add(el);
  }, delay);
});

document.querySelectorAll('.g-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-16px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
