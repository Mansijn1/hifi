import { processVisuals } from './process-visuals.js';

const advanceDelay = 3200;

const steps = [
  {
    number: '01',
    title: 'Onsite Inspection and Upfront Quote',
    description: 'We assess the job in person, explain your options clearly, and give you a free no-obligation quote with no hidden surprises.',
    caption: 'Clear scope before work starts',
  },
  {
    number: '02',
    title: 'Licensed Repair or Installation',
    description: 'Our experienced NSW licensed plumbers complete the work using quality materials, proper equipment, and tidy workmanship.',
    caption: 'NSW Licence #349910C trade standard',
  },
  {
    number: '03',
    title: '12-Month Warranty and Clean Finish',
    description: 'We test everything thoroughly, leave the site clean and tidy, and back our parts and labour with a 12-month warranty.',
    caption: '12-month parts and labour warranty',
  },
];

export function renderProcess() {
  return `<section class="process-section" id="how-we-work" data-process data-plumbing-effects="routing" data-plumbing-tone="dark" aria-labelledby="process-title">
    <div class="container">
      <div class="section-heading process-heading">
        <div><p class="eyebrow">HOW WE WORK</p><h2 id="process-title">From first call to clean finish.</h2></div>
        <button class="process-play" type="button" data-process-play data-playing aria-controls="process-steps" hidden>Pause steps</button>
      </div>
      <div class="process-flow" id="process-steps">
        <div class="process-track" role="group" aria-label="Select a step">
          ${steps.map((step, index) => `<div class="process-stop">
            <button class="process-marker" type="button" aria-label="Step ${step.number}, ${step.title}" aria-controls="process-step-${step.number}"${index === 0 ? ' aria-current="step"' : ''}>${step.number}</button>
          </div>`).join('')}
        </div>
        <ol class="process-list" role="list">
          ${steps.map((step, index) => `<li class="process-step" id="process-step-${step.number}" data-process-step${index === 0 ? ' data-current' : ''}>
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
  const control = section.querySelector('[data-process-play]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let timer;
  let paused = false;
  let hovering = false;
  let keyboardFocus = false;
  let visible = false;

  function activate(index) {
    if (active === index) return;
    active = index;
    items.forEach((item, position) => {
      item.toggleAttribute('data-current', position === index);
      stops[position].toggleAttribute('data-complete', position < index);
      if (position === index) markers[position].setAttribute('aria-current', 'step');
      else markers[position].removeAttribute('aria-current');
    });
  }

  function refreshPlayback() {
    window.clearTimeout(timer);
    if (!visible || paused || hovering || keyboardFocus || document.hidden || reduced.matches) return;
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

  control.addEventListener('click', () => {
    paused = !paused;
    control.toggleAttribute('data-playing', !paused);
    control.textContent = paused ? 'Resume steps' : 'Pause steps';
    refreshPlayback();
  });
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
    item.addEventListener('click', () => choose(index));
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

  function updateMotion() {
    control.hidden = reduced.matches || !('IntersectionObserver' in window);
    refreshPlayback();
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refreshPlayback();
    });
    observer.observe(section);
  }
  document.addEventListener('visibilitychange', refreshPlayback);
  reduced.addEventListener('change', updateMotion);
  updateMotion();
}
