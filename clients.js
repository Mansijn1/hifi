const localClients = [
  ['KFC', 'kfc.jpg'],
  ['RSPCA', 'rspca.jpg'],
  ['Structen', 'structen.jpg'],
  ['Blue Eco Homes', 'blue-eco-homes.jpg'],
  ['Hines Constructions', 'hines-constructions.jpg'],
  ['Reitsma Constructions', 'reitsma.svg'],
  ['Blue Mountains City Council', 'blue-mountains-city-council.png'],
  ['National Parks and Wildlife Service', 'national-parks-and-wildlife-service-logo.jpg'],
  ['NGP', 'ngp-logo.jpg'],
  ["Wendy's Home Care", 'wendys-home-care-logo.jpg'],
  ['Buildfix', 'buildfix-logo.jpg'],
  ['United Petroleum', 'united-petrol-logo.jpg'],
  ['Patterson', 'patterson.png'],
  ['Redeye Construction Interiors', 'REDEYE-CONSTRUCTION-INTERIORS-LOGO-2020-.webp'],
  ['World Gym', 'world-gym.png'],
].map(([name, file]) => [name, `/assets/clients/${file}`]);

const officialClients = [
  ['7-Eleven', '2021/06/seven-eleven-logo.jpg'],
  ['Ezi Bin', '2021/06/ezi-bin-logo.jpg'],
  ['Greystanes Disability Services', '2021/06/greystanes-disability-services-logo.jpg'],
  ['Chambers Cellars', '2021/06/chambers-cellars-logo.jpg'],
].map(([name, file]) => [name, `https://hifloplumbing.com.au/wp-content/uploads/${file}`]);

const clients = [...localClients, ...officialClients];

function sequence(duplicate = false) {
  return `<ul class="client-sequence" role="list"${duplicate ? ' aria-hidden="true"' : ' data-client-sequence'}>${clients.map(([name, src]) => `
    <li class="client-logo">
      <span class="client-logo__name">${name}</span>
      <img src="${src}" alt="" loading="lazy" decoding="async" draggable="false">
    </li>`).join('')}</ul>`;
}

export function renderClients() {
  return `<section class="clients-section" id="clients" aria-labelledby="clients-title" data-client-strip data-plumbing-effects="routing" data-plumbing-tone="dark">
    <div class="container">
      <h2 class="clients-heading" id="clients-title">Our clients and partners</h2>
      <div class="client-viewport" id="clients-viewport" role="region" aria-label="Scrollable client and partner logos" tabindex="0">
        <div class="client-track">${sequence(true)}${sequence()}${sequence(true)}</div>
      </div>
    </div>
  </section>`;
}

export function mountClients() {
  const section = document.querySelector('[data-client-strip]');
  if (!section) return;

  const viewport = section.querySelector('.client-viewport');
  const items = section.querySelector('[data-client-sequence]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let position = 0;
  let frame = null;
  let lastTime = null;
  let visible = !('IntersectionObserver' in window);
  let hovered = false;
  let drag = null;
  let manualScroll = false;
  let settleTimer;

  section.querySelectorAll('.client-logo img').forEach(image => {
    const update = () => image.closest('.client-logo').toggleAttribute('data-logo-ready', image.naturalWidth > 0);
    image.addEventListener('load', update);
    image.addEventListener('error', update);
    if (image.complete) update();
  });

  function wrap(left) {
    return width + (((left - width) % width) + width) % width;
  }

  function tick(now) {
    if (lastTime !== null) {
      position = wrap(position - Math.min(now - lastTime, 48) * .034);
      viewport.scrollLeft = position;
    }
    lastTime = now;
    frame = window.requestAnimationFrame(tick);
  }

  function sync() {
    const playing = visible && width > 0 && !document.hidden && !motion.matches && !hovered && !viewport.matches(':focus-visible') && !drag && !manualScroll;
    if (playing && frame === null) {
      position = wrap(viewport.scrollLeft);
      lastTime = null;
      frame = window.requestAnimationFrame(tick);
    } else if (!playing && frame !== null) {
      window.cancelAnimationFrame(frame);
      frame = null;
    }
  }

  function measure() {
    const ratio = width ? (wrap(viewport.scrollLeft) - width) / width : 0;
    width = items.getBoundingClientRect().width;
    if (width) {
      position = width * (1 + ratio);
      viewport.scrollLeft = position;
    }
    sync();
  }

  function settle() {
    manualScroll = true;
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      manualScroll = false;
      if (width && !drag && (viewport.scrollLeft < width || viewport.scrollLeft >= width * 2)) {
        viewport.scrollLeft = wrap(viewport.scrollLeft);
      }
      sync();
    }, 180);
    sync();
  }

  section.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') hovered = true;
    sync();
  });
  section.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') hovered = false;
    sync();
  });
  viewport.addEventListener('focus', sync);
  viewport.addEventListener('blur', sync);
  viewport.addEventListener('scroll', () => {
    if (frame === null) settle();
  }, { passive: true });
  viewport.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || drag) return;
    drag = { id: event.pointerId, x: event.clientX, left: viewport.scrollLeft, mouse: event.pointerType === 'mouse' };
    if (drag.mouse) {
      viewport.setPointerCapture(event.pointerId);
      viewport.setAttribute('data-dragging', '');
    }
    sync();
  });
  viewport.addEventListener('pointermove', event => {
    if (drag?.mouse && drag.id === event.pointerId) viewport.scrollLeft = drag.left + drag.x - event.clientX;
  });
  function finishDrag(event) {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    viewport.removeAttribute('data-dragging');
    settle();
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    viewport.addEventListener(event, finishDrag);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(viewport);
  }
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(items);
  else window.addEventListener('resize', measure);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  measure();
}
