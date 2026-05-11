gsap.registerPlugin(ScrollTrigger);

const CONFIG = {
  gridCols: 4,
  gridRows: 4,
  imageSrc: 'src/hero.png',
};

const hero = document.querySelector('.hero');
const terminalTag = document.querySelector('.hero__terminal-tag');
const greeting = document.querySelector('.hero__greeting');
const subtitle = document.querySelector('.hero__subtitle');
const heroDesc = document.querySelector('.hero__description');
const heroCTA = document.querySelector('.hero__cta');
const scrollCue = document.querySelector('.hero__scroll-cue');
const imageWrap = document.querySelector('.hero__image-wrap');
const cardsSection = document.querySelector('.cards-section');
const cards = document.querySelectorAll('.card');

function initMatrixRain() {
  const canvas = document.getElementById('matrix-rain');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars = 'ダークエンジェル黑暗天使0123456789DARKANGEL<>/{}[]();:=+-*&^%$#@!';
  const charArr = chars.split('');
  const fontSize = 14;
  const columns = Math.floor(canvas.width / fontSize);
  const drops = Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(4, 11, 20, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff84';
    ctx.font = `${fontSize}px 'Fira Code', monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = charArr[Math.floor(Math.random() * charArr.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      ctx.globalAlpha = 0.4 + Math.random() * 0.6;
      ctx.fillText(char, x, y);
      ctx.globalAlpha = 1;

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 30);
}


function typeTerminalTag() {
  const el = document.getElementById('terminal-tag');
  if (!el) return;

  const fullText = el.textContent;
  el.textContent = '';

  let i = 0;
  function type() {
    if (i < fullText.length) {
      el.textContent = fullText.slice(0, i + 1);
      i++;
      setTimeout(type, 60 + Math.random() * 40);
    }
  }
  setTimeout(type, 2000);
}

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const box = document.querySelector(".img-box");

canvas.width = box.clientWidth;
canvas.height = box.clientHeight;

const maskedImg = new Image();
maskedImg.src = "src/hero2.png";

let trails = [];
let last = null;

box.addEventListener("mousemove", (e) => {
  const rect = box.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  if (last) {
    trails.push({
      x1: last.x,
      y1: last.y,
      x2: x,
      y2: y,
      life: 1,
      width: 60
    });
  }

  last = { x, y };
});

box.addEventListener("mouseleave", () => {
  last = null;
});

function drawTrail(t) {
  ctx.beginPath();
  ctx.lineCap = "round";

  ctx.lineWidth = t.width * t.life * 1.5;

  ctx.moveTo(t.x1, t.y1);
  ctx.lineTo(t.x2, t.y2);

  ctx.strokeStyle = `rgba(0,0,0,${t.life})`;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(t.x2, t.y2, t.width * 0.4 * t.life, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(0,0,0,${t.life})`;
  ctx.fill();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.globalCompositeOperation = "source-over";
  ctx.drawImage(maskedImg, 0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = "destination-out";

  trails.forEach((t, i) => {
    drawTrail(t);

    t.life -= 0.009;

    if (t.life <= 0) trails.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

maskedImg.onload = animate;

function setupActiveNav() {
  const navLinks = document.querySelectorAll('.nav__link');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav__link[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  });
}

function buildImageGrid() {
  const grid = document.createElement('div');
  grid.classList.add('image-grid');
  grid.style.gridTemplateColumns = `repeat(${CONFIG.gridCols}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${CONFIG.gridRows}, 1fr)`;

  const totalCells = CONFIG.gridCols * CONFIG.gridRows;

  for (let i = 0; i < totalCells; i++) {
    const col = i % CONFIG.gridCols;
    const row = Math.floor(i / CONFIG.gridCols);

    const cell = document.createElement('div');
    cell.classList.add('cell');

    const inner = document.createElement('div');
    inner.classList.add('cell-inner');

    const bgPosX = (col / (CONFIG.gridCols - 1)) * 100;
    const bgPosY = (row / (CONFIG.gridRows - 1)) * 100;
    inner.style.backgroundImage = `url('${CONFIG.imageSrc}')`;
    inner.style.backgroundSize = `${CONFIG.gridCols * 100}% ${CONFIG.gridRows * 100}%`;
    inner.style.backgroundPosition = `${bgPosX}% ${bgPosY}%`;

    cell.appendChild(inner);
    grid.appendChild(cell);
  }

  imageWrap.style.display = 'none';
  imageWrap.parentNode.insertBefore(grid, imageWrap.nextSibling);

  return grid;
}
function playEntranceAnimation(onComplete) {
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: onComplete
  });

  tl.from(terminalTag, {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
  })
    .from(greeting, {
      y: 60,
      opacity: 0,
      duration: 1.2,
    }, '-=0.4')
    .from(subtitle, {
      y: 40,
      opacity: 0,
      duration: 1,
    }, '-=0.7')
    .from(heroDesc, {
      y: 30,
      opacity: 0,
      duration: 0.9,
    }, '-=0.6')
    .from(heroCTA, {
      y: 30,
      opacity: 0,
      duration: 0.8,
    }, '-=0.5')
    .from('.img-box', {
      scale: 0.9,
      opacity: 0,
      x: 30,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=0.6')
    .from('.image-grid', {
      scale: 0.9,
      opacity: 0,
      duration: 1.2,
    }, '-=0.8')
    .from(scrollCue, {
      opacity: 0,
      y: 20,
      duration: 0.6,
    }, '-=0.4');

  return tl;
}
function setupScrollSplit(grid) {
  const cells = grid.querySelectorAll('.cell');
  const totalCells = cells.length;

  const splitTL = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: '400px',  // Start split animation after 300px of normal scroll
      end: '+=200%',              // 2× viewport of scroll distance while pinned
      scrub: 1,
      pin: true,
      anticipatePin: 1,
    },
  });

  splitTL.to(terminalTag, {
    y: -80,
    opacity: 0,
    duration: 0.15,
    ease: 'power2.in',
  }, 0);

  splitTL.to(greeting, {
    y: -100,
    opacity: 0,
    duration: 0.15,
    ease: 'power2.in',
  }, 0);

  splitTL.to(subtitle, {
    y: -60,
    opacity: 0,
    duration: 0.15,
    ease: 'power2.in',
  }, 0);

  splitTL.to(heroDesc, {
    y: -40,
    opacity: 0,
    duration: 0.12,
    ease: 'power2.in',
  }, 0);

  splitTL.to(heroCTA, {
    y: -30,
    opacity: 0,
    duration: 0.12,
    ease: 'power2.in',
  }, 0);

  splitTL.to('.img-box', {
    y: -100,
    opacity: 0,
    duration: 0.15,
    ease: 'power2.in',
  }, 0);

  splitTL.to(scrollCue, {
    opacity: 0,
    duration: 0.08,
  }, 0);

  splitTL.to(grid, {
    gap: '8px',
    duration: 0.1,
    ease: 'power1.out',
  }, 0.12);

  cells.forEach((cell, i) => {
    const col = i % CONFIG.gridCols;
    const row = Math.floor(i / CONFIG.gridCols);

    const centerCol = (CONFIG.gridCols - 1) / 2;
    const centerRow = (CONFIG.gridRows - 1) / 2;

    const dx = (col - centerCol) * 150;
    const dy = (row - centerRow) * 150;

    const rotation = ((col * 7 + row * 13) % 30) - 15;

    const distFromCenter = Math.sqrt(
      Math.pow(col - centerCol, 2) + Math.pow(row - centerRow, 2)
    );
    const maxDist = Math.sqrt(
      Math.pow(centerCol, 2) + Math.pow(centerRow, 2)
    );
    const normalizedDist = distFromCenter / maxDist;
    const staggerOffset = normalizedDist * 0.15;

    splitTL.to(cell, {
      x: dx,
      y: dy,
      rotation: rotation,
      scale: 0.5,
      opacity: 0,
      duration: 0.4,
      ease: 'power3.inOut',
    }, 0.18 + staggerOffset);
  });

  const flashEl = document.createElement('div');
  flashEl.className = 'split-flash';
  flashEl.style.cssText = `
    position: absolute;
    top: 50%; left: 50%;
    width: 0; height: 0;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,230,118,.3), rgba(0,229,255,.12), transparent 70%);
    transform: translate(-50%, -50%);
    pointer-events: none;
    z-index: 5;
    opacity: 1;
  `;
  hero.appendChild(flashEl);

  splitTL.to(flashEl, {
    width: 900,
    height: 900,
    opacity: 0,
    duration: 0.3,
    ease: 'power2.out',
  }, 0.48);

  splitTL.to(grid, {
    opacity: 0,
    duration: 0.15,
  }, 0.65);
}

function setupTimelineAnimations() {
  const timelineItems = document.querySelectorAll('.timeline__item');
  
  // Section title animation
  gsap.from('.about-section .cards-section__title', {
    scrollTrigger: {
      trigger: '.about-section .cards-section__title',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  });

  gsap.from('.about-section .cards-section__subtitle', {
    scrollTrigger: {
      trigger: '.about-section .cards-section__subtitle',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.15,
  });

  // Animate the line drawing down
  gsap.from('.timeline__line', {
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top 75%',
      end: 'bottom 80%',
      scrub: 1.5,
    },
    scaleY: 0,
    transformOrigin: 'top center',
    ease: 'none',
  });

  // Animate each timeline item based on its direction
  timelineItems.forEach((item, i) => {
    const isLeft = item.classList.contains('timeline__item--left');
    const xOffset = isLeft ? -50 : 50;

    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      x: xOffset,
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  });
}

function setupCardAnimations() {
  gsap.from('#projects .cards-section__title', {
    scrollTrigger: {
      trigger: '#projects .cards-section__title',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  });

  gsap.from('#projects .cards-section__subtitle', {
    scrollTrigger: {
      trigger: '#projects .cards-section__subtitle',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.15,
  });

  cards.forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
        toggleActions: 'play none none reverse',
      },
      y: 80,
      opacity: 0,
      scale: 0.92,
      rotation: ((i * 7) % 5) - 2.5,
      duration: 0.9,
      delay: i * 0.08,
      ease: 'power3.out',
    });
  });
}

function setupCardTilt() {
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      const rotateX = ((y - cy) / cy) * -20;
      const rotateY = ((x - cx) / cx) * -20;

      gsap.to(card, {
        rotationX: rotateX,
        rotationY: rotateY,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power2.out',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.4)',
      });
    });
  });
}

function setupNavBehavior() {
  const nav = document.querySelector('.nav');

  ScrollTrigger.create({
    onUpdate: (self) => {
      const direction = self.direction;
      const scrollY = window.scrollY;

      if (direction === 1 && scrollY > 100) {
        gsap.to(nav, { y: -100, duration: 0.35, ease: 'power2.inOut' });
      } else {
        gsap.to(nav, { y: 0, duration: 0.35, ease: 'power2.inOut' });
      }
    },
  });
}

function setupParallaxGlows() {
  gsap.to('.ambient-glow--red', {
    y: 200,
    x: 100,
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 2,
    },
  });

  gsap.to('.ambient-glow--green', {
    y: -150,
    x: -80,
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 2,
    },
  });
}

function setupMagneticLinks() {
  document.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('mousemove', (e) => {
      const rect = link.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(link, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out',
      });
    });

    link.addEventListener('mouseleave', () => {
      gsap.to(link, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    });
  });
}

function boot() {
  initMatrixRain();
  typeTerminalTag();
  setupActiveNav();

  const grid = buildImageGrid();

  const tempImg = new Image();
  tempImg.src = CONFIG.imageSrc;

  const init = () => {
    playEntranceAnimation(() => {
      setupScrollSplit(grid);
      setupTimelineAnimations();
      setupSkillsAnimations();
      setupCardAnimations();
      setupSocialAnimations();
      setupResumeAndContactAnimations();
      setupParallaxGlows();
      ScrollTrigger.refresh();
    });

    setupCardTilt();
    setupNavBehavior();
    setupMagneticLinks();
  };

  if (tempImg.complete) {
    requestAnimationFrame(init);
  } else {
    tempImg.onload = () => requestAnimationFrame(init);
    setTimeout(init, 3000);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

function setupSkillsAnimations() {
  const bubbles = document.querySelectorAll('.skill-bubble');

  // Title animations
  gsap.from('.skills-section .cards-section__title', {
    scrollTrigger: {
      trigger: '.skills-section .cards-section__title',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  });

  gsap.from('.skills-section .cards-section__subtitle', {
    scrollTrigger: {
      trigger: '.skills-section .cards-section__subtitle',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.15,
  });

  // Scatter bubbles randomly
  bubbles.forEach((bubble) => {
    // Random position between 5% and 85% to keep mostly inside the container
    const randomTop = Math.random() * 80 + 5;
    const randomLeft = Math.random() * 80 + 5;
    
    bubble.style.top = `${randomTop}%`;
    bubble.style.left = `${randomLeft}%`;
  });

  // Initialize Draggable
  if (typeof Draggable !== 'undefined') {
    Draggable.create('.skill-bubble', { 
      bounds: '.skills-scatter-area', 
      edgeResistance: 0.65 
    });
  }

  // Staggered bubbles and circular progress animations
  bubbles.forEach((bubble, index) => {
    const bar = bubble.querySelector('.progress-bar');
    const targetProgress = parseInt(bubble.getAttribute('data-progress'), 10) || 0;
    
    // Circle circumference (r=46) -> 2 * PI * 46 ≈ 289.026
    const circumference = 289.026;
    const offset = circumference - (targetProgress / 100) * circumference;

    // Pop in bubble
    gsap.from(bubble, {
      scrollTrigger: {
        trigger: '.skills-scatter-area',
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
      scale: 0,
      opacity: 0,
      rotation: (Math.random() - 0.5) * 90,
      duration: 0.8,
      ease: 'back.out(1.7)',
      delay: index * 0.05,
    });

    // Animate circular progress stroke
    gsap.to(bar, {
      scrollTrigger: {
        trigger: '.skills-scatter-area',
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
      strokeDashoffset: offset,
      duration: 1.5,
      ease: 'power2.out',
      delay: index * 0.05 + 0.5,
    });
  });
}

function setupSocialAnimations() {
  // Fade and slide in the Orbital sub-section
  gsap.from('.social-orbital-wrapper', {
    scrollTrigger: {
      trigger: '.social-section',
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
    opacity: 0,
    y: 50,
    scale: 0.9,
    duration: 1,
    ease: 'power3.out',
  });

  // Fade and slide in the Marquee sub-section
  gsap.from('.social-marquee-wrapper', {
    scrollTrigger: {
      trigger: '.social-section',
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power3.out',
    delay: 0.2, // slight delay after orbital
  });
}

function setupResumeAndContactAnimations() {
  // Resume Section Scroll Animation
  gsap.from('.resume-section .cards-section__title, .resume-section .cards-section__subtitle', {
    scrollTrigger: {
      trigger: '.resume-section',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
  });

  gsap.from('.resume-container', {
    scrollTrigger: {
      trigger: '.resume-container',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 60,
    opacity: 0,
    scale: 0.95,
    duration: 1,
    ease: 'power3.out',
  });

  // Resume Download Button Click Animation
  const downloadBtn = document.getElementById('download-btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
      // Create a quick timeline for a "press and pop" effect
      const tl = gsap.timeline();
      tl.to(downloadBtn, { scale: 0.9, duration: 0.1, ease: 'power2.in' })
        .to(downloadBtn, { scale: 1.05, duration: 0.2, ease: 'back.out(2)' })
        .to(downloadBtn, { scale: 1, duration: 0.1, ease: 'power2.out' });
        
      // Pulse glow effect
      gsap.fromTo(downloadBtn, 
        { boxShadow: '0 0 0 rgba(0, 230, 118, 0)' },
        { boxShadow: '0 0 30px rgba(0, 230, 118, 0.8)', duration: 0.5, yoyo: true, repeat: 1 }
      );
    });
  }

  // Contact Section Scroll Animation
  gsap.from('.contact-section .cards-section__title, .contact-section .cards-section__subtitle', {
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
  });

  gsap.from('.terminal-form-wrapper', {
    scrollTrigger: {
      trigger: '.terminal-form-wrapper',
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  });

  // Contact Form Submission Animation
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', (e) => {
      // We don't preventDefault here because we want the mailto action to fire.
      // But we CAN animate the button simultaneously!
      
      const btnText = submitBtn.querySelector('.btn__text');
      const originalText = btnText.innerText;
      
      submitBtn.classList.add('sending');
      btnText.innerText = 'TRANSMITTING...';
      
      gsap.to(submitBtn, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 5 });

      // Reset button after a few seconds (assuming the mail client opened)
      setTimeout(() => {
        submitBtn.classList.remove('sending');
        btnText.innerText = originalText;
        gsap.to(submitBtn, { scale: 1, duration: 0.3 });
      }, 3000);
    });
  }
}
