import { branches, email, isValidPhone, phone, phoneLink } from './business.js';
import { mountChat } from './chat.js';
import { mountClients } from './clients.js';
import { createEnquiryActions } from './enquiry.js';
import { bindPageSelectors, mountPhotoReel, renderHome } from './home.js';
import { mountServices, renderPage } from './pages.js';
import { mountPlumbingBackgroundEffects } from './plumbing-background-effects.js';
import { mountProcess } from './process.js';
import { mountReviewFilters } from './reviews.js';

const route = document.body.dataset.page;
const navigation = [
  ['home', '/', 'Home'],
  ['services', '/services/', 'Services'],
  ['areas', '/areas/', 'Service Areas'],
  ['about', '/about/', 'About'],
  ['careers', '/careers/', 'Careers'],
  ['contact', '/contact/', 'Contact'],
];
const legacyRoutes = {
  '#services': '/services/',
  '#commercial': '/services/#commercial-maintenance',
  '#locations': '/areas/',
  '#about': '/about/',
  '#contact': '/contact/',
};

const officialLogo = 'https://hifloplumbing.com.au/wp-content/uploads/2022/01/hi-flo-plumbing-logo.png';
const phoneIcon = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m7 3 3 5-2.4 2.4a13 13 0 0 0 6 6L16 14l5 3v2a2 2 0 0 1-2 2C10.2 21 3 13.8 3 5a2 2 0 0 1 2-2Z" stroke-linejoin="round"/></svg>';

function brand(tryOfficial = false) {
  return `<a class="brand" href="/" aria-label="Hi Flo Plumbing home">
    <span class="brand__fallback" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="45" height="45" fill="none">
        <rect width="48" height="48" rx="8" fill="var(--navy)"/>
        <path d="M12 34V14h13v10h11v10M9.5 34h5m19 0h5" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M36 37c-.9 1.3-2.2 2.8-2.2 4a2.2 2.2 0 1 0 4.4 0c0-1.2-1.3-2.7-2.2-4Z" fill="var(--terra)"/>
      </svg>
      <span class="brand__name"><strong>HI FLO</strong><span>PLUMBING</span></span>
    </span>
    ${tryOfficial ? '<img class="brand__official" width="283" height="81" alt="" decoding="async" hidden>' : ''}
  </a>`;
}

function loadOfficialLogo() {
  const image = document.querySelector('.brand__official');
  const fallback = image.previousElementSibling;

  image.addEventListener('load', () => {
    if (!image.naturalWidth) return;
    image.hidden = false;
    fallback.hidden = true;
  }, { once: true });
  image.src = officialLogo;
}

function header() {
  const links = navigation.map(([page, path, label]) => `<a href="${path}"${page === route ? ' aria-current="page"' : ''}>${label}</a>`).join('');

  return `<div class="utility"><div class="container utility__inner">
    <span class="utility__licence">NSW Licence #349910C</span>
    <span class="utility__coverage">Blue Mountains, Penrith &amp; Western Sydney</span>
    <a href="${phoneLink}">${phoneIcon} ${phone}</a>
  </div></div>
  <header class="site-header"><div class="container site-header__inner">
    ${brand(true)}
    <button type="button" class="menu-toggle" aria-label="Menu" aria-expanded="false" aria-controls="site-navigation">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M3 12h18M3 18h18"/></svg> Menu
    </button>
    <nav id="site-navigation" aria-label="Main navigation">${links}</nav>
    <a class="button button--primary header-quote" href="/contact/#quote">Request Free Quote <span aria-hidden="true">↗</span></a>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="container">
    <div class="footer-grid">
      <div>${brand()}<div><a class="footer-phone" href="${phoneLink}">${phoneIcon} ${phone}</a></div></div>
      <nav aria-label="Footer navigation"><h2>Explore</h2>${navigation.map(([, path, label]) => `<a href="${path}">${label}</a>`).join('')}</nav>
      <div><h2>Our branches</h2>${Object.values(branches).map(branch => `<address><strong>${branch.name}</strong><span>${branch.address}</span><a href="${branch.phoneLink}">${branch.telephone}</a></address>`).join('')}</div>
      <div><h2>Trade credentials</h2><p>NSW Contractor Licence #349910C<br>ACN 619 280 536</p><p>Member of Master Plumbers &amp; Mechanical Contractors Association of NSW</p></div>
    </div>
    <div class="footer-base"><span>© ${new Date().getFullYear()} Hi Flo Plumbing Pty Ltd</span><a href="mailto:${email}">${email}</a><a class="footer-credit" href="https://jobgen.ai">Powered by JobGen AI</a></div>
  </div></footer>`;
}

function bindNavigation() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-navigation');

  function setMenuOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', () => {
    setMenuOpen(!nav.classList.contains('is-open'));
  });
  header.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !nav.classList.contains('is-open')) return;
    setMenuOpen(false);
    toggle.focus();
  });
  header.addEventListener('click', event => {
    if (event.target.closest('#site-navigation a, .header-quote')) setMenuOpen(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenuOpen(false);
  });
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target) && nav.classList.contains('is-open')) setMenuOpen(false);
  });
  window.matchMedia('(max-width: 860px)').addEventListener('change', () => setMenuOpen(false));
}

function bindEnquiries() {
  document.querySelectorAll('[data-enquiry]').forEach(form => {
    const status = form.querySelector('[data-enquiry-status]');
    form.addEventListener('input', event => {
      event.target.setCustomValidity('');
      status.replaceChildren();
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      for (const field of form.elements) {
        if (field.required && !field.value.trim()) field.setCustomValidity('Please complete this field.');
        if (field.type === 'tel' && field.value.trim() && !isValidPhone(field.value.trim())) {
          field.setCustomValidity('Enter a phone number with 8 to 15 digits.');
        }
      }
      if (!form.reportValidity()) return;
      const entries = [...new FormData(form)];
      const actions = createEnquiryActions(form.dataset.enquiry, entries);
      status.replaceChildren('Your enquiry is ready to email to Hi Flo Plumbing.', actions);
    });
  });
}

function bindImageFallbacks() {
  document.querySelectorAll('img[data-image-fallback]').forEach(image => {
    function useFallback() {
      image.removeAttribute('srcset');
      image.alt = image.dataset.fallbackAlt ?? image.alt;
      image.src = image.dataset.imageFallback;
    }

    if (image.complete && !image.naturalWidth) useFallback();
    else image.addEventListener('error', useFallback, { once: true });
  });
}

function bindVideoFallbacks() {
  const videos = document.querySelectorAll('video[data-video-fallback]');
  if (!videos.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  videos.forEach(video => {
    function syncPlayback() {
      if (reducedMotion.matches) video.pause();
      else video.play().catch(() => {});
    }

    video.addEventListener('error', () => {
      reducedMotion.removeEventListener('change', syncPlayback);
      const fallback = document.createElement('img');
      fallback.className = 'hero__video-fallback';
      fallback.src = video.dataset.videoFallback;
      fallback.alt = video.dataset.videoFallbackAlt ?? '';
      video.replaceWith(fallback);
    }, { once: true });
    reducedMotion.addEventListener('change', syncPlayback);
    syncPlayback();
  });
}

if (route === 'home' && Object.hasOwn(legacyRoutes, location.hash)) {
  location.replace(legacyRoutes[location.hash]);
} else {
  document.getElementById('site-top').innerHTML = header();
  document.getElementById('main-content').innerHTML = route === 'home' ? renderHome() : renderPage(route);
  document.getElementById('site-bottom').innerHTML = footer();
  loadOfficialLogo();
  bindNavigation();
  bindPageSelectors();
  bindImageFallbacks();
  bindVideoFallbacks();
  bindEnquiries();
  document.querySelector('a[href="#callback"]')?.addEventListener('click', () => {
    document.getElementById('callback').open = true;
  });
  if (route === 'home') {
    mountPhotoReel();
    mountClients();
    mountProcess();
    mountReviewFilters();
  }
  if (route === 'services') {
    mountServices();
  }
  mountPlumbingBackgroundEffects();
  mountChat();

  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }
}
