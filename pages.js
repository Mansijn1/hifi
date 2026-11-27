import { branches, phone, phoneLink } from './business.js';
import { renderRegions } from './regions.js';
import { renderReviewCards } from './reviews.js';
import { renderServicesPage, services } from './services.js';

export { mountServices } from './services.js';

const primaryPhone = `<a href="${phoneLink}">${phone}</a>`;
const quoteLink = '/contact/#quote';

const icons = {
  pin: '<path d="M19 10a7 7 0 1 0-14 0c0 5 7 10 7 10s7-5 7-10Z"/><circle cx="12" cy="10" r="2.25"/>',
  document: '<path d="M6 4h8l4 4v12H6zM14 4v5h4M9 13h6m-6 3h6"/>',
  phone: '<path d="M6.5 4.5h3L11 9 8.7 10.6a11.4 11.4 0 0 0 4.7 4.7L15 13l4.5 1.5v3c0 1-1 2-2 2-7.2 0-13-5.8-13-13 0-1 1-2 2-2Z"/>',
};

function iconBadge(icon, accent = '') {
  return `<span class="inner-icon${accent ? ' inner-icon--copper' : ''}" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" focusable="false">${icons[icon]}</svg></span>`;
}

function pageHeader(title, intro, withPhoto = false) {
  return `<header class="inner-hero${withPhoto ? ' photo-band inner-hero--photo' : ''}" data-plumbing-effects="routing"${withPhoto ? ' data-plumbing-tone="dark"' : ''}>
    <div class="container inner-hero__grid"><h1>${title}</h1><p>${intro}</p></div>
  </header>`;
}

function quoteBand(title, copy, withPhoto = false) {
  return `<section class="inner-band${withPhoto ? ' photo-band inner-band--photo' : ''}" data-plumbing-effects="pressure"${withPhoto ? ' data-plumbing-tone="dark"' : ''}><div class="container inner-band__row">
    <div><h2>${title}</h2><p>${copy}</p></div>
    <a class="button button--primary" href="${quoteLink}">Request Free Quote <span aria-hidden="true">↗</span></a>
  </div></section>`;
}

function branchContact(branch) {
  return `<address>${branch.address}</address><a href="${branch.phoneLink}">${branch.telephone}</a>`;
}

function branchImage(region, name) {
  return `<img class="branch-image" src="/assets/regions/${region}.webp" width="1080" height="720" alt="${name} service region" loading="lazy" decoding="async">`;
}

function areasPage() {
  return `<header class="area-hero" aria-labelledby="areas-title" data-plumbing-effects="routing" data-plumbing-tone="dark">
    <div class="container area-hero__grid">
      <div>
        <p class="eyebrow">SERVICE AREAS</p>
        <h1 id="areas-title">Plumbing from the Blue Mountains to Western Sydney.</h1>
        <p class="area-hero__intro">Check coverage for your suburb, find the right branch and ask for a free onsite quote.</p>
        <div class="button-row area-hero__actions">
          <a class="button button--primary" href="#coverage-by-region">Explore service areas <span aria-hidden="true">↓</span></a>
          <a class="button button--secondary" href="${phoneLink}">Call ${phone}</a>
        </div>
      </div>
      <figure class="area-hero__media">
        <img src="/assets/team-fleet.png" width="1200" height="768" alt="Hi Flo Plumbing team beside their service fleet" fetchpriority="high" decoding="async">
        <figcaption>${iconBadge('pin')}Blue Mountains and Penrith branches</figcaption>
      </figure>
    </div>
  </header>
  <section class="site-section areas-coverage" id="coverage-by-region" aria-labelledby="areas-region-title">
    <div class="container"><div class="section-heading"><h2 id="areas-region-title">Choose your region.</h2></div>
      ${renderRegions()}
    </div>
  </section>
  ${quoteBand('Ask about your suburb', `Call ${primaryPhone} to confirm coverage and availability.`)}`;
}

function aboutPage() {
  return `${pageHeader('About Hi Flo Plumbing', 'A local, family-run team with more than 25 years of plumbing experience across homes, businesses and construction sites.', true)}
  <section class="inner-canvas--stone"><div class="container inner-section inner-feature">
    <div><h2>Our team and 25+ years of heritage</h2>
      <p>Armen Giragossian founded Hi Flo Plumbing in 2012. Our maintenance and construction teams work across the Blue Mountains, Penrith and surrounding regions.</p>
      <p>We quote upfront, leave the work area tidy and back completed work with a 12-month parts and labour warranty.</p>
      <a class="inner-link" href="/areas/">See where we work <span aria-hidden="true">↗</span></a>
    </div>
    <figure class="inner-media">
      <img src="/assets/team-crew-truck.png" width="576" height="324" alt="Hi Flo Plumbing crew standing together in front of a company truck" loading="lazy" decoding="async">
      <figcaption>Hi Flo Plumbing Team, Licensed NSW Plumbers, Licence #349910C</figcaption>
    </figure>
  </div></section>
  <section class="inner-canvas--paper" aria-labelledby="about-fleet-title"><div class="container inner-section team-fleet-feature">
    <div><h2 id="about-fleet-title">The people and fleet behind every job</h2>
      <p>Our local crews travel across the Blue Mountains, Penrith and Western Sydney to take on plumbing maintenance, construction and urgent repairs.</p>
    </div>
    <figure class="inner-media">
      <img src="/assets/team-fleet-aerial.png" width="600" height="337" alt="Hi Flo Plumbing crew and service vehicles gathered at a work site" loading="lazy" decoding="async">
      <figcaption>Hi Flo Plumbing team and service fleet</figcaption>
    </figure>
  </div></section>
  <section class="inner-credentials" aria-labelledby="credentials-title"><div class="container inner-section">
    <h2 id="credentials-title">Licensing and membership</h2>
    <dl class="inner-credentials__list">
      <div><dt>NSW Contractor Licence</dt><dd>#349910C</dd></div>
      <div><dt>Australian Company Number (ACN)</dt><dd>619 280 536</dd></div>
      <div><dt>Industry membership</dt><dd>Master Plumbers &amp; Mechanical Contractors Association of NSW</dd></div>
    </dl>
  </div></section>
  <section class="inner-canvas--stone" aria-labelledby="about-branches-title"><div class="container inner-section">
    <h2 id="about-branches-title">Our branches</h2>
    <div class="inner-branch-grid" data-plumbing-reveal>${[[branches.mountains, 'blue-mountains', 'Blue Mountains'], [branches.penrith, 'penrith', 'Penrith']].map(([branch, region, name]) => `<article class="inner-branch" data-reveal-card>${branchImage(region, name)}<div class="inner-card-heading">${iconBadge('pin')}<h3>${branch.name}</h3></div>${branchContact(branch)}</article>`).join('')}</div>
  </div></section>
  <section class="inner-canvas--paper" id="feedback" aria-labelledby="about-feedback-title"><div class="container inner-section">
    <h2 id="about-feedback-title">Client reviews</h2>
    ${renderReviewCards()}
  </div></section>
  ${quoteBand('Talk to our team about your job', 'We can organise a free onsite inspection and explain your options before you commit.', true)}`;
}

function field(label, name, type, autocomplete, required = true) {
  return `<label class="inner-field"><span>${label}</span><input type="${type}" name="${name}" autocomplete="${autocomplete}" maxlength="120" ${required ? 'required' : ''}></label>`;
}

function enquiryForm(subject, id, fields, submitText) {
  return `<form class="inner-form" id="${id}" data-enquiry="${subject}">
    <div class="inner-form__fields">${fields}</div>
    <p class="inner-form__hint">Send the prepared draft from your email app.</p>
    <button class="button button--primary" type="submit">${submitText}</button>
    <div class="inner-form__status" data-enquiry-status aria-live="polite"></div>
  </form>`;
}

function careersPage() {
  return `${pageHeader('Join the Hi Flo Plumbing team', 'Plumbers and tradespeople can register their interest below.')}
  <div class="inner-canvas--stone"><div class="container inner-section inner-split">
    <div><h2>What we value</h2>
      <p>Our team handles residential callouts, commercial maintenance and larger construction jobs across Western Sydney and the Blue Mountains.</p>
        <figure class="inner-media inner-media--team">
          <img src="/assets/team-crew-tools.png" width="678" height="452" alt="Hi Flo Plumbing team members with their work vehicles and tools" loading="lazy" decoding="async">
          <figcaption>Join a crew that takes pride in its work</figcaption>
        </figure>
      <dl class="inner-values">
        <div><dt>Sound workmanship</dt><dd>Use the right tools and check the work before you sign it off.</dd></div>
        <div><dt>Clear communication</dt><dd>Keep customers and teammates informed as the job progresses.</dd></div>
        <div><dt>Care for the site</dt><dd>Respect the property, work safely and leave the area tidy.</dd></div>
      </dl>
      <a class="button button--secondary" href="${phoneLink}">Call ${phone}</a>
    </div>
    <div class="inner-form-panel"><div class="inner-card-heading">${iconBadge('document', 'copper')}<h2>Register your interest</h2></div>
      ${enquiryForm('Careers enquiry', 'career-enquiry', `
        ${field('Full name', 'Name', 'text', 'name')}
        ${field('Email', 'Email', 'email', 'email')}
        ${field('Phone', 'Phone', 'tel', 'tel')}
        <label class="inner-field"><span>Trade or role</span><input name="Trade or role" maxlength="120" required></label>
        <label class="inner-field inner-field--wide"><span>Experience and availability</span><textarea name="Experience and availability" rows="4" maxlength="1500" required></textarea></label>
      `, 'Prepare careers enquiry')}
    </div>
  </div></div>`;
}

function contactPage() {
  const selectedService = new URLSearchParams(globalThis.location?.search).get('service');
  const callbackOpen = globalThis.location?.hash === '#callback';
  const contactFields = `
    ${field('Full name', 'Name', 'text', 'name')}
    ${field('Phone', 'Phone', 'tel', 'tel')}
    ${field('Suburb', 'Suburb', 'text', 'address-level2')}
    ${field('Email (optional)', 'Email', 'email', 'email', false)}
  `;
  return `${pageHeader('Contact and quotes', 'Free onsite inspections and no-obligation quotes.')}
  <div class="inner-canvas--stone"><div class="container inner-section inner-split">
    <div class="inner-contact">
      <div><div class="inner-card-heading">${iconBadge('phone', 'copper')}<h2>Call Hi Flo Plumbing</h2></div><a class="inner-contact__phone" href="${phoneLink}">${phone}</a><p>Call for urgent plumbing work or to arrange an onsite inspection.</p><a href="#callback">Request a callback</a></div>
      <div>${branchImage('blue-mountains', 'Blue Mountains')}<div class="inner-card-heading">${iconBadge('pin')}<h2>${branches.mountains.name}</h2></div>${branchContact(branches.mountains)}</div>
      <div>${branchImage('penrith', 'Penrith')}<div class="inner-card-heading">${iconBadge('pin')}<h2>${branches.penrith.name}</h2></div>${branchContact(branches.penrith)}
        <h3>Penrith listing hours</h3>
        <dl class="inner-hours">
          <div><dt>Monday to Friday</dt><dd>8 am to 4:30 pm</dd></div>
          <div><dt>Saturday</dt><dd>8 am to 1 pm</dd></div>
          <div><dt>Sunday</dt><dd>Closed</dd></div>
        </dl>
        <p>Call to check availability outside these hours.</p>
      </div>
    </div>
    <div class="inner-contact-forms">
      <section class="inner-form-panel" id="quote" aria-labelledby="quote-title">
        <div class="inner-card-heading">${iconBadge('document', 'copper')}<h2 id="quote-title">Request a free quote</h2></div>
        ${enquiryForm('Free plumbing quote', 'quote-enquiry', `
          ${contactFields}
          <label class="inner-field inner-field--wide"><span>Service</span><select name="Service" required>
            <option value="">Select a service</option>
            ${services.map(service => `<option${selectedService === service.id ? ' selected' : ''}>${service.name}</option>`).join('')}
            <option>Other or unsure</option>
          </select></label>
          <label class="inner-field inner-field--wide"><span>Tell us about the job</span><textarea name="Job details" rows="4" maxlength="1500" required></textarea></label>
        `, 'Prepare quote request')}
      </section>
      <details class="inner-form-panel inner-callback" id="callback"${callbackOpen ? ' open' : ''}>
        <summary><span class="inner-card-heading">${iconBadge('phone')}<span>Request a callback</span></span></summary>
        ${enquiryForm('Plumbing callback request', 'callback-enquiry', `
          ${contactFields}
          <label class="inner-field inner-field--wide"><span>What do you need help with?</span><textarea name="Job summary" rows="3" maxlength="1000" required></textarea></label>
        `, 'Prepare callback request')}
      </details>
    </div>
  </div></div>`;
}

const pages = {
  services: renderServicesPage,
  areas: areasPage,
  about: aboutPage,
  careers: careersPage,
  contact: contactPage,
};

export function renderPage(route) {
  return pages[route]();
}
