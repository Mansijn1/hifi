import { phone, phoneLink } from './business.js';
import { renderClients } from './clients.js';
import { renderProcess } from './process.js';
import { renderScrollableRegions } from './regions.js';
import { renderFilteredReviews, renderReviewSummary } from './reviews.js';
import { renderServiceImage } from './services.js';

const categories = [
  { id: '0', name: 'Residential', tag: 'Residential', services: [
    ['bathroom-kitchen', 'Bathroom and kitchen plumbing', 'Plumbing for renovations, new fixtures and everyday repairs.'],
    ['residential-maintenance', 'Residential maintenance', 'Find leaks, repair burst pipes and keep your fixtures working.'],
  ] },
  { id: '1', name: 'Blocked Drains & Excavation', tag: 'Drainage', services: [
    ['blocked-drains', 'Blocked drains', 'CCTV inspections, drain clearing and sewer or stormwater repairs.'],
    ['excavation', 'Excavation and earthmoving', 'Groundworks for pipe trenches, drainage and site access.'],
  ] },
  { id: '2', name: 'Hot Water & Gas', tag: 'Hot water and gas', services: [
    ['hot-water', 'Hot water systems', 'Find faults, service your system or install a replacement.'],
    ['gas-fitting', 'Gas fitting', 'Install, service and repair gas appliances and pipework.'],
  ] },
  { id: '3', name: 'Commercial', tag: 'Commercial', services: [
    ['commercial-maintenance', 'Commercial maintenance', 'Planned maintenance, fit-outs and repairs for businesses and strata.'],
  ] },
];

const shield = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 4.5 6v5c0 4.5 2.8 8 7.5 10 4.7-2 7.5-5.5 7.5-10V6L12 3Z" stroke="currentColor" stroke-width="1.7"/><path d="m8.5 11.6 2.4 2.4 4.7-4.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function serviceSelector() {
  const filters = [{ id: 'all', name: 'All services' }, ...categories];
  return `<div data-selector>
    <div class="segmented" role="tablist" aria-label="Service categories">
      ${filters.map(({ id, name }, index) => `<button type="button" role="tab" id="service-tab-${id}" aria-selected="${index === 0}" aria-controls="service-panel-${id}" tabindex="${index === 0 ? 0 : -1}">${name}</button>`).join('')}
    </div>
    ${filters.map((filter, index) => `<div role="tabpanel" id="service-panel-${filter.id}" aria-labelledby="service-tab-${filter.id}" tabindex="0"${index ? ' hidden' : ''}>
      ${serviceCards(index ? [filter] : categories)}
    </div>`).join('')}
  </div>`;
}

function serviceCards(groups) {
  const cards = groups.flatMap(({ tag, services }) => services.map(([id, title, description]) => `
    <li class="service-preview-card" data-reveal-card>
      <div class="service-preview-card__media">
        ${renderServiceImage(id)}
        <span class="service-preview-card__category">${tag}</span>
      </div>
      <div class="service-preview-card__body">
        <h3><a href="/services/#${id}">${title}</a></h3>
        <p>${description}</p>
        <span class="service-preview-card__benefit">${shield}12-month warranty</span>
      </div>
      <div class="service-preview-card__footer">
        <a class="button button--primary" href="/contact/?service=${encodeURIComponent(id)}#quote" aria-label="Get a quote for ${title}">Get a quote <span aria-hidden="true">→</span></a>
      </div>
    </li>`));
  return `<ul class="service-preview-grid" role="list" aria-label="Browse plumbing services" tabindex="0" data-plumbing-reveal>${cards.join('')}</ul>`;
}

export function renderHome() {
  return `
    <section class="hero hero--video">
      <video class="hero__background-video" autoplay loop muted playsinline preload="metadata" poster="/assets/team-fleet.png" aria-hidden="true" data-video-fallback="/assets/team-fleet.png" data-video-fallback-alt="">
        <source src="/assets/hero-videohifi.mp4" type="video/mp4">
      </video>
      <div class="container hero__grid">
        <div class="hero__copy">
          <p class="hero__licence">${shield}<span>NSW Licence #349910C</span></p>
          <h1>Plumbing Across Blue Mountains and Penrith.</h1>
          <p class="hero__intro">Fast, honest local plumbing with upfront quotes.</p>
          <div class="button-row">
            <a class="button button--primary" href="/contact/#quote">Request Free Quote <span aria-hidden="true">↗</span></a>
            <a class="button button--secondary" href="${phoneLink}">Call ${phone}</a>
          </div>
        </div>
      </div>
    </section>
    <section class="site-section service-section" id="service-index" aria-labelledby="service-index-title">
      <div class="container">
        <div class="section-heading"><div><p class="eyebrow">PLUMBING SERVICES</p><h2 id="service-index-title">Find the right service.</h2></div><a class="text-link" href="/services/">Explore all services <span aria-hidden="true">↗</span></a></div>
        ${serviceSelector()}
      </div>
    </section>
    ${renderProcess()}
    <section class="site-section coverage-section" id="coverage" data-plumbing-effects="pressure">
      <div class="container">
        <div class="section-heading"><div><p class="eyebrow">SERVICE AREAS</p><h2>We work where you live.</h2></div><a class="text-link" href="/areas/">View all service areas <span aria-hidden="true">↗</span></a></div>
        <figure class="coverage-team-media">
          <img src="/assets/team-crew-truck.png" width="576" height="324" alt="Hi Flo Plumbing crew with their company truck" loading="lazy" decoding="async">
          <figcaption>Local crews serving the Blue Mountains and Western Sydney</figcaption>
        </figure>
        ${renderScrollableRegions()}
      </div>
    </section>
    ${renderClients()}
    <section class="site-section feedback-section" id="client-feedback" aria-labelledby="feedback-title" data-plumbing-effects="grid">
      <div class="container">
        <div class="section-heading feedback-heading"><div><p class="eyebrow">CLIENT FEEDBACK</p><h2 id="feedback-title">What our clients say.</h2>${renderReviewSummary()}</div><a class="text-link" href="/about/">More about our team <span aria-hidden="true">↗</span></a></div>
        ${renderFilteredReviews()}
      </div>
    </section>
    <section class="quote-band photo-band quote-band--photo" data-plumbing-effects="pressure" data-plumbing-tone="dark"><div class="container"><div class="quote-panel"><div><h2>Get a free plumbing quote.</h2><p>We’ll inspect the job onsite and explain your options before you commit.</p></div><div class="button-row"><a class="button button--primary" href="/contact/#quote">Request Free Quote <span aria-hidden="true">↗</span></a><a class="button button--secondary" href="${phoneLink}">Call ${phone}</a></div></div></div></section>`;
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

    function openHashPanel(scroll = false) {
      const index = panels.findIndex(panel => `#${panel.id}` === location.hash);
      if (index < 0) return;
      activate(index);
      if (scroll) panels[index].scrollIntoView();
    }

    openHashPanel();
    window.addEventListener('hashchange', () => openHashPanel(true));
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(index));
      tab.addEventListener('keydown', event => {
        const targets = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 };
        const next = targets[event.key];
        if (!Number.isInteger(next)) return;
        event.preventDefault();
        activate(next);
        tabs[next].focus();
      });
    });
  });
}
