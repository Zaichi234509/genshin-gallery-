/**
 * GENSHIN GALLERY - PREMIUM INTERACTIVE ENGINE
 */

// ============================================
// CHARACTER DATABASE
// ============================================
const CHARACTERS = {
  hutao: {
    id: 'hutao',
    name: 'Hu Tao',
    title: 'Fragrance in Thaw',
    element: 'Pyro',
    region: 'Liyue',
    weapon: 'Polearm',
    color: '#FF4500',
    glow: '#FF6B35',
    particles: 'ember',
    description: 'The 77th Director of the Wangsheng Funeral Parlor. She took over the business at a rather young age. Though not an out-and-out rule-breaker, she does have her own unique way of doing things. Her methods are as fiery as her vision, yet always carried out with a smile that hides deeper thoughts.',
    image: 'assets/images/hutao.png',
    officialUrl: 'https://genshin.hoyoverse.com/en/character/liyue?char=hutao'
  },
  raiden: {
    id: 'raiden',
    name: 'Raiden Shogun',
    title: 'Plane of Euthymia',
    element: 'Electro',
    region: 'Inazuma',
    weapon: 'Polearm',
    color: '#8B5CF6',
    glow: '#A855F7',
    particles: 'lightning',
    description: 'The Electro Archon who rules over Inazuma. She is the vessel of Beelzebul, who seeks eternity — an unchanging eternity that can withstand the ravages of time. Her rule is absolute, her power overwhelming, yet beneath the stern exterior lies a complex soul seeking peace.',
    image: 'assets/images/raiden.webp',
    officialUrl: 'https://genshin.hoyoverse.com/en/character/inazuma?char=raiden'
  },
  zhongli: {
    id: 'zhongli',
    name: 'Zhongli',
    title: 'Vago Mundo',
    element: 'Geo',
    region: 'Liyue',
    weapon: 'Polearm',
    color: '#D97706',
    glow: '#F59E0B',
    particles: 'geo',
    description: 'A consultant at the Wangsheng Funeral Parlor. He is a very sophisticated man who seems to know a great deal about Liyue\'s history and culture. Unbeknownst to most, he is Rex Lapis, the Geo Archon who has decided to experience the world from a mortal perspective.',
    image: 'assets/images/zhongli.jpg',
    officialUrl: 'https://genshin.hoyoverse.com/en/character/liyue?char=zhongli'
  },
  venti: {
    id: 'venti',
    name: 'Venti',
    title: 'Windborne Bard',
    element: 'Anemo',
    region: 'Mondstadt',
    weapon: 'Bow',
    color: '#10B981',
    glow: '#34D399',
    particles: 'wind',
    description: 'A bard that seems to have arrived on some unknown wind. Sometimes sings songs as old as the hills, and other times sings poems fresh and new. Likes apples and lively places but is not a fan of cheese or anything sticky. He is Barbatos, the Anemo Archon, in mortal guise.',
    image: 'assets/images/venti.jpg',
    officialUrl: 'https://genshin.hoyoverse.com/en/character/mondstadt?char=venti'
  },
  furina: {
    id: 'furina',
    name: 'Furina',
    title: 'Endless Soloist',
    element: 'Hydro',
    region: 'Fontaine',
    weapon: 'Sword',
    color: '#3B82F6',
    glow: '#60A5FA',
    particles: 'water',
    description: 'The Hydro Archon who presides over Fontaine. She is the absolute focus of the stage of judgment, a performer who never misses the spotlight. Behind the theatrical persona lies the weight of centuries of sacrifice and the burden of secrets that could change everything.',
    image: 'assets/images/furina.jpg',
    officialUrl: 'https://genshin.hoyoverse.com/en/character/fontaine?char=furina'
  },
  ayaka: {
    id: 'ayaka',
    name: 'Kamisato Ayaka',
    title: 'Frostflake Heron',
    element: 'Cryo',
    region: 'Inazuma',
    weapon: 'Sword',
    color: '#06B6D4',
    glow: '#67E8F9',
    particles: 'snow',
    description: 'The daughter of the Yashiro Commission\'s Kamisato Clan. Dignified and elegant, wise and determined. She is the embodiment of perfection in the eyes of Inazuma\'s people, yet beneath the polished surface lies a young woman who yearns for simple friendships and ordinary joys.',
    image: 'assets/images/ayaka.jpg',
    officialUrl: 'https://genshin.hoyoverse.com/en/character/inazuma?char=ayaka'
  }
};

const ELEMENT_ICONS = {
  Pyro: `<svg class="element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  Electro: `<svg class="element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  Geo: `<svg class="element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
  Anemo: `<svg class="element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>`,
  Hydro: `<svg class="element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  Cryo: `<svg class="element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M20 4L4 20"/><path d="M4 4l16 16"/></svg>`
};

// ============================================
// PARTICLE SYSTEM
// ============================================
class ParticleSystem {
  constructor(canvas, type) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.type = type;
    this.particles = [];
    this.resize();
    this.init();
    
    window.addEventListener('resize', () => this.resize());
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.w = this.canvas.width;
    this.h = this.canvas.height;
  }

  init() {
    const count = this.type === 'lightning' ? 15 : (window.innerWidth < 768 ? 40 : 80);
    for (let i = 0; i < count; i++) {
      this.particles.push(this.createParticle());
    }
  }

  createParticle() {
    const base = {
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.2,
      life: Math.random() * 100
    };

    switch (this.type) {
      case 'ember':
        return {
          ...base,
          y: this.h + Math.random() * 100,
          speedY: -Math.random() * 1.5 - 0.5,
          speedX: (Math.random() - 0.5) * 1,
          size: Math.random() * 4 + 2,
          color: `hsl(${Math.random() * 40 + 10}, 100%, ${Math.random() * 30 + 50}%)`,
          flicker: Math.random() * 0.1
        };
      case 'lightning':
        return {
          ...base,
          x: Math.random() * this.w,
          y: Math.random() * this.h * 0.5,
          segments: [],
          life: Math.random() * 30,
          maxLife: Math.random() * 20 + 10,
          active: false,
          timer: Math.random() * 100
        };
      case 'geo':
        return {
          ...base,
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          speedY: -Math.random() * 0.3 - 0.1,
          speedX: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 6 + 3,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.02,
          color: `hsl(${Math.random() * 30 + 35}, 80%, ${Math.random() * 20 + 50}%)`
        };
      case 'wind':
        return {
          ...base,
          x: -20,
          y: Math.random() * this.h,
          speedX: Math.random() * 2 + 1,
          speedY: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 8 + 4,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.05,
          color: `hsl(${Math.random() * 40 + 140}, 70%, ${Math.random() * 20 + 60}%)`
        };
      case 'water':
        return {
          ...base,
          x: Math.random() * this.w,
          y: -20,
          speedY: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 3 + 1,
          color: `hsl(${Math.random() * 20 + 200}, 80%, ${Math.random() * 20 + 60}%)`
        };
      case 'snow':
        return {
          ...base,
          x: Math.random() * this.w,
          y: -20,
          speedY: Math.random() * 1.5 + 0.5,
          speedX: (Math.random() - 0.5) * 0.8,
          size: Math.random() * 4 + 2,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.03,
          color: `hsl(${Math.random() * 20 + 180}, 60%, ${Math.random() * 20 + 80}%)`
        };
      default:
        return base;
    }
  }

  updateEmber(p) {
    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.life * 0.05) * 0.5;
    p.opacity += Math.sin(p.life * 0.1) * p.flicker;
    p.life++;
    if (p.y < -50 || p.opacity <= 0) {
      Object.assign(p, this.createParticle());
    }
  }

  updateLightning(p) {
    p.timer--;
    if (p.timer <= 0 && !p.active) {
      p.active = true;
      p.life = p.maxLife;
      p.x = Math.random() * this.w;
      p.y = Math.random() * this.h * 0.3;
      p.segments = [];
      let cx = p.x, cy = p.y;
      for (let i = 0; i < 5; i++) {
        cx += (Math.random() - 0.5) * 60;
        cy += Math.random() * 40 + 20;
        p.segments.push({ x: cx, y: cy });
      }
    }
    if (p.active) {
      p.life--;
      if (p.life <= 0) {
        p.active = false;
        p.timer = Math.random() * 80 + 40;
      }
    }
  }

  updateGeo(p) {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotSpeed;
    p.life++;
    if (p.y < -50) {
      Object.assign(p, this.createParticle());
    }
  }

  updateWind(p) {
    p.x += p.speedX;
    p.y += p.speedY + Math.sin(p.life * 0.02) * 0.3;
    p.rotation += p.rotSpeed;
    p.life++;
    if (p.x > this.w + 50) {
      Object.assign(p, this.createParticle());
    }
  }

  updateWater(p) {
    p.y += p.speedY;
    p.x += p.speedX;
    p.life++;
    if (p.y > this.h + 20) {
      Object.assign(p, this.createParticle());
    }
  }

  updateSnow(p) {
    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.life * 0.03) * 0.5;
    p.rotation += p.rotSpeed;
    p.life++;
    if (p.y > this.h + 20) {
      Object.assign(p, this.createParticle());
    }
  }

  drawEmber(p) {
    this.ctx.save();
    this.ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));
    this.ctx.fillStyle = p.color;
    this.ctx.shadowBlur = 15;
    this.ctx.shadowColor = p.color;
    this.ctx.beginPath();
    this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
  }

  drawLightning(p) {
    if (!p.active) return;
    this.ctx.save();
    this.ctx.globalAlpha = p.life / p.maxLife;
    this.ctx.strokeStyle = '#E9D5FF';
    this.ctx.lineWidth = 2;
    this.ctx.shadowBlur = 20;
    this.ctx.shadowColor = '#A855F7';
    this.ctx.beginPath();
    this.ctx.moveTo(p.x, p.y);
    p.segments.forEach(s => this.ctx.lineTo(s.x, s.y));
    this.ctx.stroke();
    this.ctx.restore();
  }

  drawGeo(p) {
    this.ctx.save();
    this.ctx.globalAlpha = p.opacity;
    this.ctx.fillStyle = p.color;
    this.ctx.shadowBlur = 10;
    this.ctx.shadowColor = p.color;
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate(p.rotation);
    this.ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i;
      const px = Math.cos(angle) * p.size;
      const py = Math.sin(angle) * p.size;
      if (i === 0) this.ctx.moveTo(px, py);
      else this.ctx.lineTo(px, py);
    }
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.restore();
  }

  drawWind(p) {
    this.ctx.save();
    this.ctx.globalAlpha = p.opacity * 0.6;
    this.ctx.strokeStyle = p.color;
    this.ctx.lineWidth = 1.5;
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate(p.rotation);
    this.ctx.beginPath();
    this.ctx.moveTo(-p.size, 0);
    this.ctx.quadraticCurveTo(0, -p.size / 2, p.size, 0);
    this.ctx.quadraticCurveTo(0, p.size / 2, -p.size, 0);
    this.ctx.stroke();
    this.ctx.restore();
  }

  drawWater(p) {
    this.ctx.save();
    this.ctx.globalAlpha = p.opacity;
    this.ctx.fillStyle = p.color;
    this.ctx.shadowBlur = 10;
    this.ctx.shadowColor = p.color;
    this.ctx.beginPath();
    this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
  }

  drawSnow(p) {
    this.ctx.save();
    this.ctx.globalAlpha = p.opacity;
    this.ctx.fillStyle = p.color;
    this.ctx.shadowBlur = 8;
    this.ctx.shadowColor = p.color;
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate(p.rotation);
    // Draw diamond shape
    this.ctx.beginPath();
    this.ctx.moveTo(0, -p.size);
    this.ctx.lineTo(p.size * 0.6, 0);
    this.ctx.lineTo(0, p.size);
    this.ctx.lineTo(-p.size * 0.6, 0);
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.restore();
  }

  animate() {
    this.ctx.clearRect(0, 0, this.w, this.h);
    
    this.particles.forEach(p => {
      switch (this.type) {
        case 'ember': this.updateEmber(p); this.drawEmber(p); break;
        case 'lightning': this.updateLightning(p); this.drawLightning(p); break;
        case 'geo': this.updateGeo(p); this.drawGeo(p); break;
        case 'wind': this.updateWind(p); this.drawWind(p); break;
        case 'water': this.updateWater(p); this.drawWater(p); break;
        case 'snow': this.updateSnow(p); this.drawSnow(p); break;
      }
    });

    requestAnimationFrame(() => this.animate());
  }
}

// ============================================
// LOADER
// ============================================
function hideLoader() {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1500);
  }
}

// ============================================
// SCROLL REVEAL
// ============================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));
}

// ============================================
// CARD SPOTLIGHT EFFECT
// ============================================
function initCardSpotlight() {
  document.querySelectorAll('.character-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });
}

// ============================================
// PARALLAX MOUSE
// ============================================
function initParallax() {
  const visual = document.querySelector('.character-visual');
  if (!visual) return;
  
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    visual.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// ============================================
// PAGE TRANSITION
// ============================================
function navigateTo(url) {
  const transition = document.querySelector('.page-transition');
  if (transition) {
    transition.classList.add('active');
    setTimeout(() => {
      window.location.href = url;
    }, 600);
  } else {
    window.location.href = url;
  }
}

function initPageTransitions() {
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && !href.startsWith('http') && !href.startsWith('#')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(href);
      });
    }
  });
}

// ============================================
// RENDER INDEX PAGE
// ============================================
function renderIndex() {
  const grid = document.getElementById('character-grid');
  if (!grid) return;

  Object.values(CHARACTERS).forEach((char, index) => {
    const card = document.createElement('a');
    card.href = `character.html?char=${char.id}`;
    card.className = `character-card reveal reveal-delay-${Math.min(index + 1, 6)}`;
    card.style.setProperty('--card-color', char.color);
    card.style.setProperty('--card-glow', char.glow);

    card.innerHTML = `
      <img src="${char.image}" alt="${char.name}" class="card-image" loading="lazy">
      <div class="card-overlay"></div>
      <div class="card-arrow">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
      <div class="card-content">
        <div class="card-element">${ELEMENT_ICONS[char.element]} ${char.element}</div>
        <h3 class="card-name">${char.name}</h3>
        <p class="card-region">${char.region}</p>
      </div>
    `;

    grid.appendChild(card);
  });

  initCardSpotlight();
  initPageTransitions();
}

// ============================================
// RENDER CHARACTER PAGE
// ============================================
function renderCharacter() {
  const params = new URLSearchParams(window.location.search);
  const charId = params.get('char');
  const char = CHARACTERS[charId];

  if (!char) {
    window.location.href = 'index.html';
    return;
  }

  // Set CSS variables for theming
  document.documentElement.style.setProperty('--char-color', char.color);
  document.documentElement.style.setProperty('--char-glow', char.glow);

  // Set page title
  document.title = `${char.name} | Genshin Gallery`;

  // Render content
  const container = document.getElementById('character-container');
  if (container) {
    container.innerHTML = `
      <div class="character-visual">
        <div class="glow-ring"></div>
        <img src="${char.image}" alt="${char.name}">
      </div>
      <div class="character-info">
        <div class="info-element">${ELEMENT_ICONS[char.element]} ${char.element}</div>
        <h1 class="info-name">${char.name}</h1>
        <p class="info-title">${char.title} · ${char.region}</p>
        <p class="info-desc">${char.description}</p>
        <div class="info-stats">
          <div class="stat-item">
            <div class="stat-label">Element</div>
            <div class="stat-value">${char.element}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Weapon</div>
            <div class="stat-value">${char.weapon}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Region</div>
            <div class="stat-value">${char.region}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Title</div>
            <div class="stat-value">${char.title}</div>
          </div>
        </div>
        <div class="btn-group">
          <a href="${char.officialUrl}" target="_blank" class="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Official Website
          </a>
          <a href="index.html" class="btn btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            Back to Gallery
          </a>
        </div>
      </div>
    `;
  }

  // Init particles for this character
  const canvas = document.getElementById('particle-canvas');
  if (canvas && char.particles) {
    new ParticleSystem(canvas, char.particles);
  }

  initParallax();
}

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  hideLoader();
  initScrollReveal();

  const isIndex = document.getElementById('character-grid');
  const isCharacter = document.getElementById('character-container');

  if (isIndex) {
    // Index page particles - mixed ambient
    const canvas = document.getElementById('particle-canvas');
    if (canvas) new ParticleSystem(canvas, 'ember');
    renderIndex();
  }

  if (isCharacter) {
    renderCharacter();
  }
});
