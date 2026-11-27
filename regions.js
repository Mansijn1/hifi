import { areas, branches } from './business.js';
import { regionLandmarks } from './region-landmarks.js';

const pin = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.6"/></svg>';

function regionalPhoto(id) {
  const landmark = regionLandmarks[id];
  const license = landmark.licenseUrl
    ? `<a href="${landmark.licenseUrl}">${landmark.license}</a>`
    : landmark.license;
  return `<figure class="regional-photo">
    <div class="regional-photo__frame"><img src="/assets/regions/${id}.webp" alt="${landmark.alt}" loading="lazy" decoding="async" style="object-position:${landmark.position ?? 'center'}"></div>
    <figcaption><strong>${landmark.caption}</strong><span><a href="${landmark.source}">${landmark.author}</a> · ${license}</span></figcaption>
  </figure>`;
}

export function renderRegions({ linkToAreas = false } = {}) {
  return `<div class="regional-explorer" data-selector>
    <div class="segmented regional-tabs" role="tablist" aria-label="Choose a service region">
      ${areas.map(({ id, name }, index) => `<button type="button" role="tab" id="region-tab-${id}" aria-selected="${index === 0}" aria-controls="${id}" tabindex="${index === 0 ? 0 : -1}">${name}</button>`).join('')}
    </div>
    ${areas.map(({ id, name, description, suburbs, branch }, index) => {
      const office = branches[branch];
      return `<div class="regional-panel" id="${id}" role="tabpanel" aria-labelledby="region-tab-${id}" tabindex="0"${index ? ' hidden' : ''}>
        ${regionalPhoto(id)}
        <article class="regional-card">
          <h3>${name}</h3>
          <p>${description}</p>
          <ul class="region-suburbs" aria-label="Covered suburbs">${suburbs.map(suburb => `<li>${suburb}</li>`).join('')}</ul>
          <div class="regional-office">
            <span class="card-icon">${pin}</span><div><strong>${office.name}</strong><address>${office.address}</address><a href="${office.phoneLink}">${office.telephone}</a></div>
          </div>
          <div class="regional-actions"><span>Call to check the next available visit.</span>${linkToAreas
            ? `<a class="text-link" href="/areas/#${id}">See area details <span aria-hidden="true">↗</span></a>`
            : '<a class="text-link" href="/contact/#quote">Request a quote <span aria-hidden="true">↗</span></a>'}</div>
        </article>
      </div>`;
    }).join('')}
  </div>`;
}

export function renderScrollableRegions() {
  return `<div class="regional-track" role="list" aria-label="Plumbing service locations" tabindex="0">
    ${areas.map(({ id, name, suburbs }) => {
      const landmark = regionLandmarks[id];
      const keySuburbs = suburbs.slice(0, 4);
      const remainingSuburbs = suburbs.length - keySuburbs.length;
      return `<article class="regional-place-card" role="listitem">
        <img class="regional-place-card__image" src="/assets/regions/${id}.webp" alt="${landmark.alt}" loading="lazy" decoding="async">
        <div class="regional-place-card__content">
          <p class="regional-place-card__eyebrow">Local service area</p>
          <h3>${name}</h3>
          <p>Hi Flo Plumbing services this area, including:</p>
          <ul class="regional-place-card__suburbs" aria-label="Key suburbs in ${name}">
            ${keySuburbs.map(suburb => `<li>${suburb}</li>`).join('')}
            ${remainingSuburbs ? `<li>+${remainingSuburbs} more</li>` : ''}
          </ul>
          <p class="regional-place-card__landmark">${landmark.caption}. Photo: <a href="${landmark.source}">${landmark.author}</a>, <a href="${landmark.licenseUrl}">${landmark.license}</a>.</p>
          <a class="regional-place-card__link" href="/areas/#${id}">View area details <span aria-hidden="true">↗</span></a>
        </div>
      </article>`;
    }).join('')}
  </div>`;
}
