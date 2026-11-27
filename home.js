import { phone, phoneLink } from './business.js';
import { renderClients } from './clients.js';
import { renderProcess } from './process.js';
import { renderHomeRegions } from './regions.js';
import { renderFilteredReviews, renderReviewSummary } from './reviews.js';
import { renderServiceImage } from './services.js';

export function renderHome() {
  return `
    <section class="hero hero--video">
      <video class="hero__background-video" loop muted playsinline preload="metadata" poster="/assets/team-fleet.png" aria-hidden="true" data-video-fallback="/assets/team-fleet.png" data-video-fallback-alt="">
        <source src="/assets/hero-videohifi.mp4" type="video/mp4">
      </video>
      <div class="container hero__grid">
        <div class="hero__copy">
          <h1>Plumbing Across Blue Mountains and Penrith.</h1>
          <p class="hero__intro">Fast, honest local plumbing with upfront quotes.</p>
          <div class="button-row hero__actions">
            <a class="button button--primary" href="/contact/#quote">Request Free Quote <span aria-hidden="true">↗</span></a>
            <a class="button button--secondary" href="${phoneLink}">Call ${phone}</a>
          </div>
        </div>
      </div>
    </section>
    <section class="service-section bg-sky-100" id="service-index" aria-labelledby="service-index-title">
      <div class="container">
        <div class="section-heading">
          <h2 id="service-index-title">Find the right service.</h2>
          <a class="text-link" href="/services/">Explore all services <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
    ${renderPhotoReel()}
    ${renderProcess()}
    <section class="site-section coverage-section bg-sky-100" id="coverage" aria-labelledby="coverage-title" data-plumbing-effects="pressure">
      <div class="container">
        <div class="section-heading">
          <h2 id="coverage-title">We work where you live.</h2>
          <a class="text-link" href="/areas/">View all service areas <span aria-hidden="true">↗</span></a>
        </div>
        ${renderHomeRegions()}
      </div>
    </section>
    ${renderClients()}
    <section class="site-section feedback-section" id="client-feedback" aria-labelledby="feedback-title">
      <div class="container">
        <header class="feedback-heading photo-band" data-plumbing-tone="dark">
          <div>
            <p class="eyebrow">CLIENT FEEDBACK</p>
            <h2 id="feedback-title">What our clients say.</h2>
          </div>
          <a class="button button--secondary" href="/about/">More about our team <span aria-hidden="true">↗</span></a>
        </header>
        ${renderReviewSummary()}
        ${renderFilteredReviews()}
      </div>
    </section>
    <section class="quote-band quote-band--home bg-sky-50"><div class="container"><div class="quote-panel"><div><h2>Get a free plumbing quote.</h2><p>We’ll inspect the job onsite and explain your options before you commit.</p></div><div class="button-row"><a class="button button--primary" href="/contact/#quote">Request Free Quote <span aria-hidden="true">↗</span></a><a class="button button--secondary" href="${phoneLink}">Call ${phone}</a></div></div></div></section>`;
}

function renderPhotoReel() {
  const entries = [
    ['blocked-drains', 'Blocked Drains', 'Clear blocked drains and find what caused the blockage.'],
    ['excavation', 'Excavation', 'Trenching and groundworks for pipework and drainage.'],
    ['hot-water', 'Hot Water Systems', 'Repairs and replacements for your hot water system.'],
    ['gas-fitting', 'Gas Fitting', 'Licensed installation, repairs and gas safety checks.'],
    ['bathroom-kitchen', 'Bathroom and Kitchen', 'Plumbing for renovations, taps, sinks and fixtures.'],
    ['residential-maintenance', 'Residential Maintenance', 'Fix leaks, burst pipes and worn fixtures.'],
    ['commercial-maintenance', 'Commercial Maintenance', 'Repairs and scheduled upkeep for businesses and strata.'],
  ];
  const items = (duplicate = false) => entries.map(([id, label, description]) => {
    const descriptionId = `photo-reel-description-${id}${duplicate ? '-copy' : ''}`;
    return `<li class="photo-reel__item">
      <a class="photo-reel__link" href="/services/#${id}" aria-label="${label}" aria-describedby="${descriptionId}"${duplicate ? ' tabindex="-1"' : ''}>
        <span class="photo-reel__media">
          ${renderServiceImage(id)}
          <span class="photo-reel__label"><span>${label}</span><span aria-hidden="true">↗</span></span>
        </span>
        <span class="photo-reel__description" id="${descriptionId}">${description}</span>
      </a>
    </li>`;
  }).join('');
  return `<section class="photo-reel bg-sky-50" aria-label="Browse plumbing services" data-photo-reel>
    <div class="photo-reel__viewport">
      <ul class="photo-reel__track" role="list">
        <li class="photo-reel__group"><ul class="photo-reel__items" role="list">${items()}</ul></li>
        <li class="photo-reel__group" aria-hidden="true"><ul class="photo-reel__items" role="list">${items(true)}</ul></li>
      </ul>
    </div>
  </section>`;
}

export function mountPhotoReel() {
  const viewport = document.querySelector('[data-photo-reel] .photo-reel__viewport');
  if (!viewport) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function updateMotion() {
    viewport.tabIndex = reducedMotion.matches ? 0 : -1;
  }

  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
}

export function bindPageSelectors() {
  document.querySelectorAll('[data-selector]').forEach(selector => {
    const tabs = [...selector.querySelectorAll('[role="tab"]')];
    const panels = [...selector.querySelectorAll('[role="tabpanel"]')];

    function activate(index) {
      tabs.forEach((tab, position) => {
        const active = position === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[position].hidden = !active;
      });
    }

    function choose(index, pointerSelection = false) {
      activate(index);
      if (!selector.hasAttribute('data-region-picker')) return;

      const panel = panels[index];
      const hash = `#${panel.id}`;
      if (location.hash !== hash) window.history.replaceState(window.history.state, '', hash);

      const narrowScreen = window.matchMedia('(max-width: 640px)').matches;
      const minVisiblePanelSpace = 112;
      if (!pointerSelection || !narrowScreen || panel.getBoundingClientRect().top <= window.innerHeight - minVisiblePanelSpace) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
    }

    function openHashPanel(scroll = false) {
      const index = panels.findIndex(panel => `#${panel.id}` === location.hash);
      if (index < 0) return;
      activate(index);
      if (scroll) panels[index].scrollIntoView();
    }

    openHashPanel();
    window.addEventListener('hashchange', () => openHashPanel(true));
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', event => choose(index, event.detail > 0));
      tab.addEventListener('keydown', event => {
        const targets = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 };
        const next = targets[event.key];
        if (!Number.isInteger(next)) return;
        event.preventDefault();
        choose(next);
        tabs[next].focus();
      });
    });
  });
}
