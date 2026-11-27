import { blueMountainsGoogleRating as googleRating, feedback } from './business.js';

const filters = [
  ['all', 'All Reviews'],
  ['blocked-drains', 'Blocked Drains'],
  ['hot-water-and-gas', 'Hot Water and Gas'],
  ['general-plumbing', 'General Plumbing'],
];

const checkmark = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function reviewText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderStars(rating) {
  return `<span class="review-stars" role="img" aria-label="${rating} out of 5 stars">
    <span aria-hidden="true">★★★★★</span>
    <span class="review-stars__fill" aria-hidden="true" style="width:${rating * 20}%">★★★★★</span>
  </span>`;
}

export function renderReviewSummary() {
  return `<div class="review-summary">
    <div class="review-summary__context">
      <span class="review-summary__trust">${checkmark} Verified Local Feedback</span>
      <span class="review-summary__area">across Blue Mountains and Penrith</span>
    </div>
    <div class="review-summary__links">
      <a class="review-summary__score" href="${googleRating.source}" aria-label="${googleRating.score} out of 5 for the Blue Mountains Google listing, via Birdeye"><strong>${googleRating.score} / 5</strong> Blue Mountains</a>
      <a class="review-summary__maps" href="${googleRating.maps}">Google Reviews <span aria-hidden="true">↗</span></a>
    </div>
  </div>`;
}

export function renderReviewCards(id, { reveal = true } = {}) {
  return `<ul class="review-grid" role="list"${reveal ? ' data-plumbing-reveal' : ''}${id ? ` id="${id}"` : ''}>${feedback.map(review => {
    const initials = review.name.split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join('').toUpperCase();
    return `<li class="review-card" data-reveal-card data-review-category="${review.category}">
    <div class="review-card__top">${renderStars(review.rating)}<span class="review-card__service">${reviewText(review.topic)}</span></div>
    <div class="review-card__copy">
      ${review.excerpt ? `<blockquote>“${reviewText(review.excerpt)}”</blockquote>` : ''}
      <p>${reviewText(review.summary)}</p>
    </div>
    <div class="review-card__footer">
      <span class="review-card__avatar" aria-hidden="true">${reviewText(initials)}</span>
      <div class="review-card__byline"><strong>${reviewText(review.name)}</strong>${review.sourceUrl
        ? `<a href="${review.sourceUrl}">${reviewText(review.source)}</a>`
        : `<span>${reviewText(review.source)}</span>`}</div>
      <span class="review-card__verified">${checkmark} Source verified</span>
    </div>
  </li>`;
  }).join('')}</ul>`;
}

export function renderFilteredReviews() {
  return `<div data-feedback-filters>
    <div class="review-filters" role="group" aria-label="Filter client reviews">
      ${filters.map(([value, label]) => `<button type="button" data-review-filter="${value}" aria-pressed="${value === 'all'}" aria-controls="filtered-client-reviews">${label}</button>`).join('')}
    </div>
    ${renderReviewCards('filtered-client-reviews', { reveal: false })}
    <p class="review-empty" data-review-empty hidden>No published reviews in this category yet.</p>
    <span class="review-filter-status" role="status" data-review-status></span>
  </div>`;
}

export function mountReviewFilters() {
  const section = document.querySelector('[data-feedback-filters]');
  const buttons = [...section.querySelectorAll('[data-review-filter]')];
  const cards = [...section.querySelectorAll('[data-review-category]')];
  const grid = section.querySelector('#filtered-client-reviews');
  const empty = section.querySelector('[data-review-empty]');
  const status = section.querySelector('[data-review-status]');

  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.reviewFilter;
    buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    let shown = 0;
    cards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.reviewCategory !== filter;
      if (!card.hidden) shown++;
    });
    grid.hidden = shown === 0;
    empty.hidden = shown !== 0;
    status.textContent = shown ? `${shown} ${shown === 1 ? 'review' : 'reviews'} shown.` : empty.textContent;
  }));
}
