import { processVisuals } from './process-visuals.js';

const advanceDelay = 3200;

const steps = [
  {
    number: '1',
    title: 'Inspect and quote clearly',
    description: 'We assess the job onsite, explain your options and provide an upfront quote.',
    caption: 'Know the scope before work starts',
  },
  {
    number: '2',
    title: 'Complete licensed work',
    description: 'Our licensed plumbers carry out the plumbing or drainage work with care.',
    caption: 'NSW Licence #349910C',
  },
  {
    number: '3',
    title: 'Leave a clean, warranted finish',
    description: 'We test the work, clean up and provide a 12-month parts and labour warranty.',
    caption: '12-month parts and labour warranty',
  },
];

export function renderProcess() {
  return `<section class="process-section" id="how-we-work" data-process aria-labelledby="process-title">
    <div class="container">
      <header class="process-heading">
        <p class="eyebrow">HOW WE WORK</p>
        <h2 id="process-title">Three clear steps.</h2>
      </header>
      <div class="process-flow" id="process-steps">
        <span class="process-indicator" aria-hidden="true"></span>
        <ol class="process-list" role="list">
          ${steps.map((step, index) => `<li class="process-step" id="process-step-${step.number}" data-process-step${index === 0 ? ' data-current' : ''}>
            <div class="process-stop">
              <button class="process-marker" type="button" aria-label="Step ${step.number}, ${step.title}" aria-controls="process-step-${step.number}"${index === 0 ? ' aria-current="step"' : ''}>${step.number.padStart(2, '0')}</button>
            </div>
            <article class="process-card">
              <h3>${step.title}</h3>
              <p>${step.description}</p>
              <figure class="process-preview">
                ${processVisuals[index]}
                <figcaption>${step.caption}</figcaption>
              </figure>
            </article>
          </li>`).join('')}
        </ol>
      </div>
    </div>
  </section>`;
}

export function mountProcess() {
  const section = document.querySelector('[data-process]');
  const flow = section.querySelector('.process-flow');
  const items = [...flow.querySelectorAll('[data-process-step]')];
  const stops = [...flow.querySelectorAll('.process-stop')];
  const markers = stops.map(stop => stop.querySelector('.process-marker'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let timer;
  let hovering = false;
  let keyboardFocus = false;
  let visible = false;

  function activate(index) {
    if (active === index) return;
    active = index;
    flow.style.setProperty('--process-position', index);
    items.forEach((item, position) => {
      item.toggleAttribute('data-current', position === index);
      stops[position].toggleAttribute('data-complete', position < index);
      if (position === index) markers[position].setAttribute('aria-current', 'step');
      else markers[position].removeAttribute('aria-current');
    });
  }

  function refreshPlayback() {
    window.clearTimeout(timer);
    if (!visible || hovering || keyboardFocus || document.hidden || reduced.matches) return;
    timer = window.setTimeout(() => {
      activate((active + 1) % items.length);
      refreshPlayback();
    }, advanceDelay);
  }

  function choose(index) {
    activate(index);
    markers[index].focus({ preventScroll: true });
    refreshPlayback();
  }

  flow.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hovering = true;
    refreshPlayback();
  });
  flow.addEventListener('pointerleave', () => {
    hovering = false;
    refreshPlayback();
  });
  flow.addEventListener('focusin', event => {
    keyboardFocus = event.target.matches(':focus-visible');
    refreshPlayback();
  });
  flow.addEventListener('focusout', event => {
    if (flow.contains(event.relatedTarget)) return;
    keyboardFocus = false;
    refreshPlayback();
  });
  items.forEach((item, index) => {
    item.querySelector('.process-card').addEventListener('click', () => choose(index));
    markers[index].addEventListener('click', () => choose(index));
    markers[index].addEventListener('keydown', event => {
      const previous = (index + items.length - 1) % items.length;
      const next = (index + 1) % items.length;
      const keys = { ArrowLeft: previous, ArrowUp: previous, ArrowRight: next, ArrowDown: next, Home: 0, End: items.length - 1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      choose(keys[event.key]);
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refreshPlayback();
    });
    observer.observe(section);
  }
  document.addEventListener('visibilitychange', refreshPlayback);
  reduced.addEventListener('change', refreshPlayback);
}
