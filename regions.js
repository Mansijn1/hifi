import { areas, branches } from './business.js';
import { regionLandmarks } from './region-landmarks.js';

const pin = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.6"/></svg>';
const selectedMark = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const featuredAreaIds = new Set(['blue-mountains', 'penrith', 'hawkesbury', 'lithgow']);

function landmarkImage(id, { decorative = false } = {}) {
  const { alt, position = 'center' } = regionLandmarks[id];
  return `<img src="/assets/regions/${id}.webp" alt="${decorative ? '' : alt}" loading="lazy" decoding="async" style="object-position:${position}">`;
}

function landmarkCredit(landmark) {
  const license = landmark.licenseUrl
    ? `<a href="${landmark.licenseUrl}">${landmark.license}</a>`
    : landmark.license;
  return `<a href="${landmark.source}">${landmark.author}</a> · ${license}`;
}

function regionalPhoto(id) {
  const landmark = regionLandmarks[id];
  return `<figure class="regional-photo">
    <div class="regional-photo__frame">${landmarkImage(id)}</div>
    <figcaption><strong>${landmark.caption}</strong><span>${landmarkCredit(landmark)}</span></figcaption>
  </figure>`;
}

export function renderRegions({ linkToAreas = false } = {}) {
  return `<div class="regional-explorer" data-selector data-region-picker>
    <div class="regional-tabs" role="tablist" aria-label="Choose a service region">
      ${areas.map(({ id, name }, index) => `<button class="region-choice" type="button" role="tab" id="region-tab-${id}" aria-selected="${index === 0}" aria-controls="${id}" tabindex="${index === 0 ? 0 : -1}">
        <span class="region-choice__image">
          ${landmarkImage(id, { decorative: true })}
          <span class="region-choice__indicator" aria-hidden="true">${selectedMark}</span>
        </span>
        <span class="region-choice__name">${name}</span>
      </button>`).join('')}
    </div>
    ${areas.map(({ id, name, description, suburbs, branch }, index) => {
      const office = branches[branch];
      return `<div class="regional-panel" id="${id}" role="tabpanel" aria-labelledby="region-tab-${id}" tabindex="0"${index ? ' hidden' : ''}>
        <article class="regional-card">
          <div>
            <h3>${name}</h3>
            <p>${description}</p>
          </div>
          <div class="regional-coverage">
            <h4>Covered suburbs</h4>
            <ul class="region-suburbs" role="list">${suburbs.map(suburb => `<li>${suburb}</li>`).join('')}</ul>
          </div>
          <div class="regional-office">
            <span class="card-icon">${pin}</span>
            <div>
              <strong>${office.name}</strong>
              <address>${office.address}</address>
              <a href="${office.phoneLink}">Call ${office.telephone}</a>
            </div>
          </div>
          <div class="regional-actions"><span>Call to check the next available visit.</span>${linkToAreas
            ? `<a class="text-link" href="/areas/#${id}">See area details <span aria-hidden="true">↗</span></a>`
            : '<a class="button button--primary" href="/contact/#quote">Request a quote <span aria-hidden="true">↗</span></a>'}</div>
        </article>
        ${regionalPhoto(id)}
      </div>`;
    }).join('')}
  </div>`;
}

export function renderHomeRegions() {
  const cards = areas.filter(({ id }) => featuredAreaIds.has(id)).map(({ id, name }) => {
    const landmark = regionLandmarks[id];
    return `<li class="coverage-card">
      <a class="coverage-card__link" href="/areas/#${id}" aria-labelledby="coverage-card-${id}">
        <div class="coverage-card__media">${landmarkImage(id)}</div>
        <div class="coverage-card__content">
          <div>
            <h3 id="coverage-card-${id}">${name}</h3>
            <p>${landmark.caption}</p>
          </div>
          <span class="coverage-card__arrow" aria-hidden="true">↗</span>
        </div>
      </a>
      <p class="coverage-card__credit">${landmarkCredit(landmark)}</p>
    </li>`;
  });
  return `<ul class="coverage-grid" role="list">${cards.join('')}</ul>`;
}
