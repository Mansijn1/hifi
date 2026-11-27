import { phone, phoneLink } from './business.js';

const quoteLink = '/contact/#quote';
const fallbackImage = '/assets/fieldwork.webp';
const fallbackAlt = 'Hi Flo Plumbing tradesperson using a wrench on outdoor pipework';
const warranty = '12-Month Parts and Labour Warranty';

const categories = [
  ['all', 'All Services'],
  ['drainage', 'Blocked Drains and Excavation'],
  ['hot-water-gas', 'Hot Water and Gas'],
  ['bathroom-kitchen', 'Bathroom and Kitchen'],
  ['commercial', 'Commercial Maintenance'],
];

export const services = [
  {
    id: 'blocked-drains',
    category: 'drainage',
    name: 'Blocked Drains and Sewer Lines',
    imageAlt: 'Two Hi Flo plumbers working on pipework beside a brick house',
    description: 'We find what caused the blockage, clear the affected line and leave the work area tidy.',
    work: ['CCTV drain inspections', 'High-pressure drain clearing', 'Sewer and stormwater repairs'],
    specs: [
      ['What we check', 'We look for obstructions, damaged pipes and likely causes of recurring blockages.'],
      ['Before we leave', 'We test drainage where accessible and explain any repairs still needed.'],
    ],
  },
  {
    id: 'excavation',
    category: 'drainage',
    name: 'Excavation and Earthmoving Work',
    imageAlt: 'Compact excavator with a wide bucket on a worksite',
    description: 'We plan and carry out groundworks for new pipework, drainage repairs and site preparation.',
    work: ['Trenching for water and drainage lines', 'Targeted excavation around damaged pipes', 'Equipment suited to site access'],
    specs: [
      ['Site assessment', 'We check access, ground conditions and existing services before choosing equipment.'],
      ['Scope and reinstatement', 'Your quote sets out what we’ll dig, install, backfill and make good.'],
    ],
  },
  {
    id: 'hot-water',
    category: 'hot-water-gas',
    name: 'Hot Water Systems',
    imageAlt: 'Outdoor hot water cylinder and connections beside a house',
    description: 'We diagnose hot water faults and quote on a repair or a replacement sized for your property.',
    work: ['Fault finding and repairs', 'Hot water system replacement', 'Electric, gas and solar options'],
    specs: [
      ['System selection', 'We consider your usage, available space and existing connections before recommending a unit.'],
      ['Installation check', 'We test operation after installation and show you the controls.'],
    ],
  },
  {
    id: 'gas-fitting',
    category: 'hot-water-gas',
    name: 'Gas Fitting',
    imageAlt: 'Gas cooktop with one burner lit',
    description: 'Our licensed gas fitters install, test and service gas pipework and appliances.',
    work: ['Cooktop and heater connections', 'Gas pipework installation and repairs', 'Gas appliance and connection checks'],
    specs: [
      ['Before installation', 'We check the appliance requirements, site access and existing gas supply.'],
      ['Testing and compliance', 'We test the completed work and explain any compliance documentation that applies.'],
    ],
  },
  {
    id: 'bathroom-kitchen',
    category: 'bathroom-kitchen',
    name: 'Bathroom and Kitchen Plumbing',
    imageAlt: 'Freestanding bathtub in a tiled bathroom',
    description: 'We coordinate the plumbing around your layout, fixtures and renovation schedule.',
    work: ['Bathroom, kitchen and laundry rough-ins', 'Tap, sink and fixture installation', 'Pipework repairs and fit-offs'],
    specs: [
      ['Layout review', 'We check fixture locations, pipe routes and access before work starts.'],
      ['Work stages', 'Where the project needs separate rough-in and fit-off visits, we identify those stages in the quote.'],
    ],
  },
  {
    id: 'residential-maintenance',
    category: 'bathroom-kitchen',
    name: 'Residential Maintenance',
    imageAlt: 'Copper pipework exposed beside a brick wall',
    description: 'We handle everyday household plumbing faults and explain the scope and price before starting.',
    work: ['Bathroom and kitchen fixture repairs', 'Leak detection and pipe repairs', 'General plumbing checks'],
    specs: [
      ['Fault assessment', 'We trace the issue to its source and explain repair options in plain language.'],
      ['Ongoing care', 'We’ll explain what needs attention now and what can be planned for later.'],
    ],
  },
  {
    id: 'commercial-maintenance',
    category: 'commercial',
    name: 'Commercial and Strata Maintenance',
    imageAlt: 'Aerial view of the Kelso service station project',
    description: 'We help businesses and property managers resolve faults and organise ongoing upkeep with clear communication.',
    work: ['Commercial repairs and fit-outs', 'Scheduled inspections and maintenance', 'Backflow testing and maintenance'],
    specs: [
      ['Site coordination', 'We discuss access, shutdown requirements and suitable work times with your site contact.'],
      ['Maintenance scope', 'We’ll set out the immediate work and any follow-up maintenance in the quote.'],
    ],
  },
];

const scopes = [
  { name: 'Home and Renovation', icon: '<path d="m3 10 9-7 9 7M5 9v11h14V9M10 20v-6h4v6"/>' },
  { name: 'Drains and Excavation', icon: '<path d="M3 5h8v7h5v-3h5v11h-5v-3H8V10H3z"/>' },
  { name: 'Commercial and Strata', icon: '<path d="M4 21h16M7 21V5h10v16m-7-12h1m2 0h1m-4 4h1m2 0h1m-3 8v-4h2v4"/>' },
];

const comparison = [
  {
    id: 'response',
    label: 'Response Approach',
    descriptions: [
      'Assess the fault or renovation plans, then coordinate the work around your home and other trades.',
      'Inspect the line and site access, then select the clearing or excavation equipment for the job.',
      'Agree on access, work times and site contacts to minimise disruption for occupants and staff.',
    ],
  },
  {
    id: 'quote',
    label: 'Quote Transparency',
    descriptions: [
      'Set out the fixtures, labour and work stages in a free no-obligation quote before you commit.',
      'Separate diagnosis, clearing and repair work so you can see what is included.',
      'Identify the proposed work, any shutdowns and separate maintenance items in the quote.',
    ],
  },
  {
    id: 'warranty',
    label: 'Warranty Coverage',
    descriptions: [
      'A 12-month parts and labour warranty backs the plumbing work we complete.',
      'Our 12-month parts and labour warranty applies to the plumbing work agreed in your scope.',
      'Completed plumbing work carries our 12-month parts and labour warranty. We’ll explain the coverage for your site.',
    ],
  },
];

const arrow = '<span aria-hidden="true">↗</span>';
const check = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
const chevron = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

export function renderServiceImage(id) {
  const { imageAlt } = services.find(service => service.id === id);
  return `<img src="/assets/services/${id}.webp" width="1080" height="720" alt="${imageAlt}" loading="lazy" decoding="async" data-image-fallback="${fallbackImage}" data-fallback-alt="${fallbackAlt}">`;
}

function serviceCard(service) {
  return `<article class="service-card scroll-mt-24" id="${service.id}" data-service-card="${service.category}" data-reveal-card>
    <div class="service-card__media">
      ${renderServiceImage(service.id)}
    </div>
    <div class="service-card__body">
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <ul class="service-card__points" role="list">${service.work.map(point => `<li>${check}${point}</li>`).join('')}</ul>
      <details class="service-card__specs">
        <summary>View service specs${chevron}</summary>
        <dl>${service.specs.map(([label, detail]) => `<div><dt>${label}</dt><dd>${detail}</dd></div>`).join('')}</dl>
      </details>
      <div class="service-card__actions">
        <span class="service-card__warranty">${check}${warranty}</span>
        <a class="button button--primary" href="/contact/?service=${service.id}#quote" aria-label="Get Quote for This Service, ${service.name}">Get Quote for This Service ${arrow}</a>
      </div>
    </div>
  </article>`;
}

function scopeMatrix() {
  return `<section class="service-scope" id="service-scope" aria-labelledby="service-scope-title" data-plumbing-effects="pressure" data-plumbing-tone="dark">
    <div class="container service-scope__content">
      <h2 id="service-scope-title">Compare the service scope</h2>
      <div class="service-scope__tabs" role="tablist" aria-label="Service comparison">
        ${comparison.map(({ id, label }, index) => `<button type="button" class="service-scope__tab" role="tab" id="scope-tab-${id}" aria-controls="scope-panel-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? '0' : '-1'}">${label}</button>`).join('')}
      </div>
      ${comparison.map(({ id, descriptions }, index) => `<div class="service-scope__grid" role="tabpanel" id="scope-panel-${id}" aria-labelledby="scope-tab-${id}" tabindex="0"${index === 0 ? '' : ' hidden'} data-plumbing-reveal>
        ${scopes.map(({ name, icon }, column) => `<article class="service-scope__card" data-reveal-card>
          <span class="service-scope__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></span>
          <h3>${name}</h3><p>${descriptions[column]}</p>
        </article>`).join('')}
      </div>`).join('')}
    </div>
  </section>`;
}

export function renderServicesPage() {
  return `<header class="services-hero photo-band services-hero--photo" data-plumbing-effects="routing" data-plumbing-tone="dark">
    <div class="container services-hero__layout">
      <div>
        <h1>Plumbing Services Across Blue Mountains and Penrith</h1>
        <p>Licensed plumbing with upfront quotes for homes, businesses and worksites.</p>
        <div class="services-actions">
          <a class="button button--primary" href="${quoteLink}">Get a Free Quote ${arrow}</a>
          <a class="button button--secondary" href="${phoneLink}">Call ${phone}</a>
        </div>
      </div>
      <dl class="services-hero__credentials" aria-label="Plumbing credentials">
        <div><dt>NSW Contractor Licence</dt><dd>#349910C</dd></div>
        <div><dt>Trade association</dt><dd>Master Plumbers NSW member</dd></div>
      </dl>
    </div>
  </header>
  <section class="service-showcase" id="service-showcase" aria-labelledby="service-showcase-title" data-plumbing-effects="grid">
    <div class="container">
      <div class="service-showcase__heading">
        <h2 id="service-showcase-title">Find the right plumbing service</h2>
        <p class="service-showcase__count" role="status" data-service-count>${services.length} services</p>
      </div>
      <div class="service-filters" role="group" aria-label="Filter plumbing services">
        ${categories.map(([id, label], index) => `<button type="button" class="service-filters__button" data-service-filter="${id}" aria-controls="service-cards" aria-pressed="${index === 0}">${label}</button>`).join('')}
      </div>
      <div class="service-showcase__grid" id="service-cards" data-service-selection="all" data-plumbing-reveal>
        ${services.map(serviceCard).join('')}
      </div>
    </div>
  </section>
  ${scopeMatrix()}
  <section class="services-cta photo-band services-cta--photo" aria-labelledby="services-cta-title" data-plumbing-effects="routing">
    <div class="container">
      <div class="services-cta__panel">
        <div><h2 id="services-cta-title">Get a Free No-Obligation Quote</h2>
          <p>Book a free onsite inspection and get the price before work begins.</p></div>
        <div class="services-actions">
          <a class="button button--primary" href="${quoteLink}">Request a Free Quote ${arrow}</a>
          <a class="button button--secondary" href="${phoneLink}">Call ${phone}</a>
        </div>
      </div>
    </div>
  </section>`;
}

export function mountServices() {
  const showcase = document.getElementById('service-showcase');
  const buttons = [...showcase.querySelectorAll('[data-service-filter]')];
  const cards = [...showcase.querySelectorAll('[data-service-card]')];
  const count = showcase.querySelector('[data-service-count]');
  const grid = document.getElementById('service-cards');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let animation;

  function filterServices(selection, animate = true) {
    if (grid.dataset.serviceSelection === selection) return;
    grid.dataset.serviceSelection = selection;
    let visible = 0;
    for (const card of cards) {
      const matches = selection === 'all' || card.dataset.serviceCard === selection;
      card.hidden = !matches;
      card.toggleAttribute('data-service-match', matches && selection !== 'all');
      if (matches) visible++;
    }
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.serviceFilter === selection)));
    count.textContent = `${visible} ${visible === 1 ? 'service' : 'services'}`;
    animation?.cancel();
    if (animate && !motion.matches && grid.animate) {
      animation = grid.animate([{ opacity: .9, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }], {
        duration: 220,
        easing: 'ease-out',
      });
    }
  }

  buttons.forEach(button => button.addEventListener('click', () => filterServices(button.dataset.serviceFilter)));
  motion.addEventListener('change', () => { if (motion.matches) animation?.cancel(); });
  window.addEventListener('hashchange', () => {
    const target = cards.find(card => `#${card.id}` === window.location.hash);
    if (!target) return;
    if (target.hidden) filterServices(target.dataset.serviceCard, false);
    target.scrollIntoView({ block: 'start', behavior: motion.matches ? 'auto' : 'smooth' });
  });

  const scope = document.getElementById('service-scope');
  const tabs = [...scope.querySelectorAll('[role="tab"]')];
  const panels = [...scope.querySelectorAll('[role="tabpanel"]')];

  function selectScope(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectScope(index));
    tab.addEventListener('keydown', event => {
      const moves = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 };
      if (!Object.hasOwn(moves, event.key)) return;
      event.preventDefault();
      selectScope(moves[event.key]);
      tabs[moves[event.key]].focus();
    });
  });
}
