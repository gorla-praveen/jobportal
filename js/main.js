/* ===== Job Portal - Main JS ===== */

/* --- Navbar mobile toggle --- */
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = mobileNav.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = mobileNav.classList.contains('open') ? '0' : '1';
    spans[2].style.transform = mobileNav.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });
}

/* --- Hero Carousel --- */
function initCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  let current = 0;
  const total = slides.length;

  function goTo(n) {
    slides[current].classList.remove('active');
    current = (n + total) % total;
    slides[current].classList.add('active');
  }

  const prev = document.querySelector('.carousel-btn.prev');
  const next = document.querySelector('.carousel-btn.next');
  if (prev) prev.addEventListener('click', () => goTo(current - 1));
  if (next) next.addEventListener('click', () => goTo(current + 1));

  setInterval(() => goTo(current + 1), 5000);
}

/* --- Job Tabs --- */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const target = document.querySelector(btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });
}

/* --- Search Filter (jobs.html) --- */
function initSearch() {
  const searchInput = document.querySelector('#job-search');
  const jobCards = document.querySelectorAll('.job-card');
  if (!searchInput) return;
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    jobCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(q) ? '' : 'none';
    });
  });

  const checkboxes = document.querySelectorAll('.filter-check input[type=checkbox]');
  checkboxes.forEach(cb => {
    cb.addEventListener('change', filterJobs);
  });

  function filterJobs() {
    const checked = [...checkboxes].filter(c => c.checked).map(c => c.value);
    if (!checked.length) { jobCards.forEach(c => c.style.display = ''); return; }
    jobCards.forEach(card => {
      const match = checked.some(v => card.dataset.type === v || card.dataset.location === v || card.dataset.category === v);
      card.style.display = match ? '' : 'none';
    });
  }

  const salarySlider = document.querySelector('#salary-slider');
  const salaryValue = document.querySelector('#salary-value');
  if (salarySlider && salaryValue) {
    salarySlider.addEventListener('input', () => {
      salaryValue.textContent = '$' + parseInt(salarySlider.value).toLocaleString();
    });
  }
}

/* --- File Upload Preview --- */
function initFileUpload() {
  const fileInput = document.querySelector('#resume-file');
  const fileLabel = document.querySelector('.file-upload p');
  if (fileInput && fileLabel) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length) {
        fileLabel.textContent = fileInput.files[0].name;
      }
    });
    const uploadArea = document.querySelector('.file-upload');
    if (uploadArea) uploadArea.addEventListener('click', () => fileInput.click());
  }
}

/* --- Apply Form Validation --- */
function initApplyForm() {
  const form = document.querySelector('#apply-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = 'var(--secondary)';
      } else {
        field.style.borderColor = '';
      }
    });
    if (valid) {
      const btn = form.querySelector('[type=submit]');
      btn.textContent = '✓ Application Submitted!';
      btn.style.background = '#1a6b4a';
      btn.disabled = true;
      showToast('Application submitted successfully!', 'success');
    }
  });
}

/* --- Dashboard Tab --- */
function initDashboard() {
  const navItems = document.querySelectorAll('.dash-nav-item[data-panel]');
  const panels = document.querySelectorAll('.dash-panel');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(n => n.classList.remove('active'));
      panels.forEach(p => p.style.display = 'none');
      item.classList.add('active');
      const panel = document.querySelector('#' + item.dataset.panel);
      if (panel) panel.style.display = '';
    });
  });
}

/* --- Toast notification --- */
function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed; bottom: 30px; right: 30px; z-index: 9999;
    background: ${type === 'success' ? 'var(--primary)' : '#c62828'};
    color: #fff; padding: 14px 24px; border-radius: 10px;
    font-family: var(--font-body); font-size: 14px; font-weight: 500;
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
    animation: fadeInUp 0.3s ease;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

/* --- Scroll animations --- */
function initScrollAnim() {
  const els = document.querySelectorAll('[data-anim]');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('animate'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  els.forEach(el => observer.observe(el));
}

/* --- Init --- */
document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  initTabs();
  initSearch();
  initFileUpload();
  initApplyForm();
  initDashboard();
  initScrollAnim();
});