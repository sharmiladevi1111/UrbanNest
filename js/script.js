/* ============================================================
   UrbanNest — script.js
   ============================================================ */

'use strict';

/* ============================================================
   DATA
   ============================================================ */
const products = [
  { id: 1, name: 'Scandinavian Sofa Set', category: 'furniture', price: 1299, oldPrice: 1799, rating: 4.8, reviews: 128, discount: '28% OFF', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop', bg: '#E8DDD0' },
  { id: 2, name: 'Nordic Dining Table', category: 'furniture', price: 849, oldPrice: 1099, rating: 4.7, reviews: 94, discount: '23% OFF', img: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=400&h=300&fit=crop', bg: '#D4E8D0' },
  { id: 3, name: 'Arc Floor Lamp', category: 'lighting', price: 249, oldPrice: 349, rating: 4.9, reviews: 212, discount: '29% OFF', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop', bg: '#FFF3D0' },
  { id: 4, name: 'Boho Macramé Wall Art', category: 'decor', price: 89, oldPrice: 129, rating: 4.6, reviews: 67, discount: '31% OFF', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop', bg: '#E8D0E0' },
  { id: 5, name: 'Velvet Upholstered Bed', category: 'bedroom', price: 1499, oldPrice: 1999, rating: 4.8, reviews: 156, discount: '25% OFF', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop', bg: '#D0D8E8' },
  { id: 6, name: 'Rattan Pendant Light', category: 'lighting', price: 179, oldPrice: 229, rating: 4.7, reviews: 88, discount: '22% OFF', img: 'https://unsplash.com/photos/turned-on-pendant-lamps-Ry9WBo3qmoc', bg: '#FFF3D0' },
  { id: 7, name: 'Ceramic Planter Set', category: 'decor', price: 65, oldPrice: 95, rating: 4.5, reviews: 203, discount: '32% OFF', img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop', bg: '#D4E8D0' },
  { id: 8, name: 'Japandi Coffee Table', category: 'furniture', price: 569, oldPrice: 749, rating: 4.9, reviews: 174, discount: '24% OFF', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=300&fit=crop', bg: '#E8DDD0' },
];

const bestsellers = [
  { id: 9, name: 'Cloud Sofa', price: 2199, img: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=300&fit=crop', bg: '#E8DDD0', rank: '#1 Trending' },
  { id: 10, name: 'Marble Side Table', price: 389, img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop', bg: '#D0D8E8', rank: '#2 Popular' },
  { id: 11, name: 'Linen Duvet Cover', price: 129, img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop', bg: '#FFF3D0', rank: '#3 Loved' },
  { id: 12, name: 'Geometric Rug 5x8', price: 459, img: 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&h=300&fit=crop', bg: '#D4E8D0', rank: '#4 Best Buy' },
];

/* ============================================================
   CART STATE
   ============================================================ */
let cart = JSON.parse(localStorage.getItem('urbannest_cart') || '[]');

function saveCart() {
  localStorage.setItem('urbannest_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce((a, b) => a + b.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartItemCount').textContent = `(${count})`;

  const body = document.getElementById('cartBody');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    body.innerHTML = `<div class="cart-empty">
      <i class="fas fa-shopping-bag"></i>
      <p>Your cart is empty</p>
      <a href="#products" class="btn btn-primary" id="startShoppingBtn">Start Shopping</a>
    </div>`;
    footer.style.display = 'none';
    document.getElementById('startShoppingBtn')?.addEventListener('click', closeCart);
  } else {
    body.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img" style="background:${item.bg};overflow:hidden;padding:0">
          <img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;display:block" onerror="this.style.display='none';this.parentElement.style.fontSize='28px';this.parentElement.textContent='🛋️'">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price} × ${item.qty}</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
          <i class="fas fa-times"></i>
        </button>
      </div>
    `).join('');
    const total = cart.reduce((a, b) => a + b.price * b.qty, 0);
    document.getElementById('cartTotal').textContent = `$${total.toLocaleString()}`;
    footer.style.display = 'block';
  }
}

function addToCart(id) {
  const product = [...products, ...bestsellers].find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(p => p.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart!`);

  // Animate badge
  const badge = document.getElementById('cartCount');
  badge.classList.add('pop');
  setTimeout(() => badge.classList.remove('pop'), 300);
}

window.removeFromCart = function(id) {
  cart = cart.filter(p => p.id !== id);
  saveCart();
  updateCartUI();
};

/* ============================================================
   CART SIDEBAR
   ============================================================ */
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);

/* ============================================================
   TOAST
   ============================================================ */
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ============================================================
   RENDER PRODUCTS
   ============================================================ */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '½';
  return s;
}

function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = products.map(p => {
    const hidden = filter !== 'all' && p.category !== filter ? 'hidden' : '';
    return `
    <div class="product-card ${hidden}" data-category="${p.category}" data-id="${p.id}">
      <div class="product-img" style="background:${p.bg}">
        <div class="product-img-bg" style="width:100%;height:100%;overflow:hidden">
          <img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.4s ease" onerror="this.parentElement.style.fontSize='80px';this.parentElement.style.display='flex';this.parentElement.style.alignItems='center';this.parentElement.style.justifyContent='center';this.outerHTML='🛋️'">
        </div>
        ${p.discount ? `<span class="product-discount">${p.discount}</span>` : ''}
        <button class="product-wishlist" onclick="toggleWishlist(this)">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-stars">
          ${renderStars(p.rating)}
          <span>(${p.reviews})</span>
        </div>
        <div class="product-price-row">
          <div>
            <span class="product-price">$${p.price}</span>
            ${p.oldPrice ? `<span class="product-old-price" style="margin-left:6px">$${p.oldPrice}</span>` : ''}
          </div>
          <button class="add-to-cart" onclick="handleAddToCart(this, ${p.id})" title="Add to cart">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function handleAddToCart(btn, id) {
  btn.classList.add('added');
  btn.innerHTML = '<i class="fas fa-check"></i>';
  setTimeout(() => {
    btn.classList.remove('added');
    btn.innerHTML = '<i class="fas fa-plus"></i>';
  }, 1500);
  addToCart(id);
}

window.handleAddToCart = handleAddToCart;
window.toggleWishlist = function(btn) {
  btn.classList.toggle('active');
  showToast(btn.classList.contains('active') ? 'Added to wishlist!' : 'Removed from wishlist');
};

function renderBestsellers() {
  document.getElementById('bestsellersGrid').innerHTML = bestsellers.map(p => `
    <div class="bestseller-card product-card" data-id="${p.id}">
      <div class="bs-inner">
        <div class="bs-img" style="background:${p.bg};overflow:hidden;padding:0">
          <img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.4s ease" onerror="this.style.display='none';this.parentElement.style.fontSize='70px';this.parentElement.style.display='flex';this.parentElement.style.alignItems='center';this.parentElement.style.justifyContent='center'">
        </div>
        <div class="bs-info">
          <span class="bs-rank">${p.rank}</span>
          <div class="bs-name">${p.name}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
            <span class="bs-price">$${p.price}</span>
            <button class="add-to-cart" onclick="handleAddToCart(this, ${p.id})" title="Add to cart">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ============================================================
   FILTER BUTTONS
   ============================================================ */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
    // Re-apply reveal to new items
    observeReveal();
  });
});

/* ============================================================
   NAVBAR SCROLL + MOBILE MENU
   ============================================================ */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 500);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// Active link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
  });
});

/* ============================================================
   SEARCH
   ============================================================ */
document.getElementById('searchToggle').addEventListener('click', () => {
  document.getElementById('searchBar').classList.toggle('open');
  if (document.getElementById('searchBar').classList.contains('open')) {
    setTimeout(() => document.getElementById('searchInput').focus(), 300);
  }
});
document.getElementById('searchClose').addEventListener('click', () => {
  document.getElementById('searchBar').classList.remove('open');
});

/* ============================================================
   DARK MODE
   ============================================================ */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const savedTheme = localStorage.getItem('urbannest_theme') || 'light';
html.setAttribute('data-theme', savedTheme);
themeToggle.querySelector('i').className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('urbannest_theme', next);
  themeToggle.querySelector('i').className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  showToast(next === 'dark' ? '🌙 Dark mode on' : '☀️ Light mode on');
});

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-a').classList.remove('open');
    });

    if (!isOpen) {
      item.classList.add('open');
      answer.classList.add('open');
    }
  });
});

/* ============================================================
   TESTIMONIAL SLIDER
   ============================================================ */
let currentSlide = 0;
const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('sliderDots');
let slidesPerView = getSlidesPerView();
let totalSlides = document.querySelectorAll('.testimonial-card').length;
let maxSlide = Math.ceil(totalSlides / slidesPerView) - 1;

function getSlidesPerView() {
  return window.innerWidth < 680 ? 1 : window.innerWidth < 1000 ? 2 : 3;
}

function buildDots() {
  slidesPerView = getSlidesPerView();
  maxSlide = Math.max(0, totalSlides - slidesPerView);
  dotsContainer.innerHTML = '';
  for (let i = 0; i <= maxSlide; i++) {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === currentSlide ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function goToSlide(n) {
  currentSlide = Math.max(0, Math.min(n, maxSlide));
  const cardWidth = track.querySelector('.testimonial-card').offsetWidth + 24;
  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

document.getElementById('prevBtn').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToSlide(currentSlide + 1));

// Auto slide
let autoSlide = setInterval(() => goToSlide(currentSlide + 1 > maxSlide ? 0 : currentSlide + 1), 4500);
track.closest('.testimonial-slider').addEventListener('mouseenter', () => clearInterval(autoSlide));
track.closest('.testimonial-slider').addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1 > maxSlide ? 0 : currentSlide + 1), 4500);
});

window.addEventListener('resize', () => { buildDots(); goToSlide(0); });

/* ============================================================
   NEWSLETTER FORM VALIDATION
   ============================================================ */
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  const msg = document.getElementById('newsletterMsg');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.className = 'newsletter-msg error';
    msg.textContent = 'Please enter a valid email address.';
    return;
  }
  msg.className = 'newsletter-msg success';
  msg.textContent = '🎉 You\'re subscribed! Welcome to the UrbanNest family.';
  document.getElementById('newsletterEmail').value = '';
  setTimeout(() => msg.textContent = '', 5000);
});

/* ============================================================
   CONTACT FORM VALIDATION
   ============================================================ */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const fields = [
    { id: 'cName', err: 'cNameErr', label: 'Name is required.' },
    { id: 'cEmail', err: 'cEmailErr', label: 'Valid email is required.', isEmail: true },
    { id: 'cSubject', err: 'cSubjectErr', label: 'Subject is required.' },
    { id: 'cMsg', err: 'cMsgErr', label: 'Message is required.' },
  ];
  let valid = true;
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    const errEl = document.getElementById(f.err);
    el.classList.remove('error');
    errEl.textContent = '';
    const val = el.value.trim();
    if (!val || (f.isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))) {
      el.classList.add('error');
      errEl.textContent = f.label;
      valid = false;
    }
  });
  if (valid) {
    document.getElementById('contactSuccess').textContent = '✅ Your message has been sent! We\'ll get back to you within 24 hours.';
    document.getElementById('contactForm').reset();
    setTimeout(() => document.getElementById('contactSuccess').textContent = '', 6000);
  }
});

/* ============================================================
   BACK TO TOP
   ============================================================ */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function observeReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .reveal-right, .reveal-up').forEach(el => {
    if (!el.classList.contains('visible')) observer.observe(el);
  });
}

/* ============================================================
   SMOOTH SCROLL FOR NAV LINKS
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   CATEGORY CARD CLICK
   ============================================================ */
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    const cat = card.dataset.category.toLowerCase();
    document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const btn = [...document.querySelectorAll('.filter-btn')].find(b =>
        b.dataset.filter === cat || (cat === 'kitchen' && b.dataset.filter === 'all')
      ) || document.querySelector('[data-filter="all"]');
      btn.click();
    }, 700);
  });
});

/* ============================================================
   PRODUCT IMAGE HOVER ZOOM
   ============================================================ */
document.addEventListener('mouseover', e => {
  const img = e.target.closest('.product-img img, .bs-img img');
  if (img) img.style.transform = 'scale(1.08)';
});
document.addEventListener('mouseout', e => {
  const img = e.target.closest('.product-img img, .bs-img img');
  if (img) img.style.transform = 'scale(1)';
});

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderBestsellers();
  updateCartUI();
  buildDots();
  observeReveal();

  // Hero animations kick off immediately
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal, .hero .reveal-right').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);
});
