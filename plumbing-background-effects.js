const routingPaths = [
  ['navy', 'M-58 403H176Q205 403 205 374V333Q205 305 233 305H452Q485 305 485 272V223Q485 191 517 191H783Q816 191 816 158V96Q816 65 847 65H1492'],
  ['copper', 'M-54 438H355Q385 438 385 407V360Q385 330 414 330H632Q662 330 662 300V270Q662 237 695 237H1055Q1086 237 1086 206V157Q1086 128 1115 128H1494'],
  ['navy', 'M774 520V421Q774 389 806 389H1024Q1057 389 1057 357V331Q1057 302 1086 302H1494'],
];

const gridPaths = [
  ...Array.from({ length: 31 }, (_, index) => `M${index * 48} 0v480`),
  ...Array.from({ length: 11 }, (_, index) => `M0 ${index * 48}h1440`),
].join('');

function layer(name, drawing) {
  return `<svg class="plumbing-layer plumbing-layer--${name}" viewBox="0 0 1440 480" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false">${drawing}</svg>`;
}

function PlumbingBackgroundEffects(variant) {
  const artwork = [];
  if (variant === 'routing' || variant === 'network') {
    artwork.push(layer('routing', routingPaths.map(([tone, path]) =>
      `<g class="plumbing-route--${tone}"><path d="${path}"/><path class="plumbing-flow" d="${path}"/></g>`,
    ).join('')));
  }
  if (variant === 'grid' || variant === 'network') {
    artwork.push(layer('grid', `<path d="${gridPaths}"/>`));
  }
  if (variant === 'pressure' || variant === 'network') {
    artwork.push(layer('pressure', `<g class="plumbing-pressure-center">
      <circle cx="1155" cy="215" r="53"/>
      <circle cx="1155" cy="215" r="109"/>
      <circle cx="1155" cy="215" r="169"/>
      <circle class="plumbing-ripple" cx="1155" cy="215" r="130"/>
    </g><g class="plumbing-pressure-small">
      <circle cx="369" cy="403" r="41"/>
      <circle cx="369" cy="403" r="87"/>
    </g>`));
  }

  const effect = document.createElement('div');
  effect.className = 'plumbing-effects';
  effect.setAttribute('aria-hidden', 'true');
  effect.innerHTML = artwork.join('');
  return effect;
}

function mountCardReveals(reducedMotion) {
  if (!('IntersectionObserver' in window)) return;
  const cards = [...document.querySelectorAll('[data-plumbing-reveal] [data-reveal-card]')];
  if (!cards.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      observer.unobserve(card);
      if (reducedMotion.matches || card.matches(':focus-within')) return;
      function finish(event) {
        if (event.target !== card || event.animationName !== 'plumbing-card-reveal') return;
        card.removeAttribute('data-revealed');
        card.removeEventListener('animationend', finish);
        card.removeEventListener('animationcancel', finish);
      }
      card.addEventListener('animationend', finish);
      card.addEventListener('animationcancel', finish);
      card.setAttribute('data-revealed', '');
    });
  }, { threshold: 0.15 });

  cards.forEach((card, index) => {
    card.style.setProperty('--plumbing-reveal-delay', `${(index % 3) * 75}ms`);
    observer.observe(card);
  });
}

export function mountPlumbingBackgroundEffects() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  mountCardReveals(reducedMotion);
  const effects = new Map([...document.querySelectorAll('[data-plumbing-effects]')].map(section => {
    const effect = PlumbingBackgroundEffects(section.dataset.plumbingEffects);
    section.prepend(effect);
    return [section, effect];
  }));
  if (!effects.size) return;

  const visible = new Set();
  let frame = null;

  function update() {
    frame = null;
    if (reducedMotion.matches || document.hidden) return;
    visible.forEach(section => {
      const bounds = section.getBoundingClientRect();
      const center = bounds.top + bounds.height / 2;
      const position = (window.innerHeight / 2 - center) / (window.innerHeight / 2 + bounds.height / 2);
      const shift = Math.max(-1, Math.min(1, position)) * 16;
      effects.get(section).style.setProperty('--plumbing-scroll', `${shift.toFixed(1)}px`);
    });
  }

  function queueUpdate() {
    if (frame === null && visible.size && !reducedMotion.matches && !document.hidden) {
      frame = window.requestAnimationFrame(update);
    }
  }

  function syncMotion() {
    effects.forEach((effect, section) => {
      const active = visible.has(section) && !reducedMotion.matches && !document.hidden;
      effect.toggleAttribute('data-plumbing-active', active);
      if (reducedMotion.matches) effect.style.removeProperty('--plumbing-scroll');
    });
    queueUpdate();
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      syncMotion();
    });
    effects.forEach((_, section) => observer.observe(section));
  } else {
    effects.forEach((_, section) => visible.add(section));
  }

  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate);
  document.addEventListener('visibilitychange', syncMotion);
  reducedMotion.addEventListener('change', syncMotion);
  syncMotion();
}
