import { findCoverage, isValidPhone, phone, phoneLink } from './business.js';
import { createEnquiryActions } from './enquiry.js';

const callTeam = { label: `Call ${phone}`, href: phoneLink };
const chatName = 'Hi Flo Help Desk';
const openKey = 'hi-flo-concierge-open';
const gasWarnings = [
  /\b(?:gas|lpg)(?: (?:line|pipe|supply|cylinder|fitting|meter))?(?: (?:is|might be|could be))? leak(?:s|ing)?\b/i,
  /\b(?:smell(?:s|ing)?|leak(?:s|ing)?)(?: of| like| in| from)?(?: my| our| the| a)? (?:natural )?(?:gas|lpg)\b/i,
  /\b(?:gas smell|gas odou?r|rotten eggs|carbon monoxide)\b/i,
];
const urgentWater = /\b(?:burst pipes?|flood(?:ed|ing)?|water pouring|water backing up)\b/i;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const services = [
  {
    id: 'blocked-drains',
    label: 'Blocked Drains',
    matches: /\b(?:blocked|blockage|drains?|clogs?|clogged|sewer|sewage|gurgling)\b/i,
    reply: 'We inspect and clear blocked drains and repair damaged sewer or stormwater pipes. Tell us if the drain is slow, backing up or overflowing.',
  },
  {
    id: 'hot-water',
    label: 'Hot Water',
    matches: /\b(?:hot water|water heaters?|heat pumps?)\b/i,
    reply: 'We service, repair and replace hot water systems. For a quote, tell us whether the water has gone cold, the unit is leaking or you’re planning a replacement.',
  },
  {
    id: 'gas-fitting',
    label: 'Gas Fitting',
    matches: /\b(?:gas|gasfitting|gasfitters?|cooktops?)\b/i,
    reply: 'Our licensed gas fitters install and service gas appliances and pipework. Tell us the appliance or fitting you need help with. If you smell gas indoors, leave immediately and call Triple Zero (000) from a safe place.',
  },
  {
    id: 'bathroom-kitchen',
    label: 'Renovations',
    matches: /\b(?:bathrooms?|kitchens?|laundry|renovat(?:e|ion|ions|ing)|taps?|fixtures?|toilets?)\b/i,
    reply: 'We handle pipework, fixture installation and fit-offs for bathroom, kitchen and laundry renovations. Tell us what you’re changing and when the work is planned.',
  },
  {
    id: 'excavation',
    label: 'Excavation',
    matches: /\b(?:excavat(?:e|ion|or|ing)|earth[ -]?moving|trench(?:es|ing)?|digging)\b/i,
    reply: 'We carry out excavation and earthmoving for drainage, trenching and underground plumbing. Tell us what needs to be dug and how equipment can access the site.',
  },
  {
    id: 'commercial-maintenance',
    label: 'Commercial',
    matches: /\b(?:commercial|business|maintenance|strata|office|backflow)\b/i,
    reply: 'We handle commercial repairs, planned maintenance and plumbing fit-outs. Tell us what kind of property you manage and what work is needed.',
  },
];

const coverageOption = ['coverage', 'Check my suburb'];
const requestOptions = [
  ['quote', 'Request free quote'],
  ['callback', 'Request a callback'],
];
const mainOptions = [['services', 'Find a service'], coverageOption, ...requestOptions];
const serviceOptions = services.map(service => [service.id, service.label]);
const backOption = ['home', 'Back to options'];
const generalQuestion = /^(?:what|which|how|where|when|who|do you|can you|are you|does|is it)\b/i;
const shortReply = /^(?:hi|hello|hey|thank you|thanks|yes|no|ok|okay|help|please|not sure)$/i;
const genericRequest = /^(?:please )?(?:(?:i )?(?:need|want|would like|get|request|book) )?(?:a |an )?(?:free )?(?:quote|callback|appointment|plumber)(?: please)?$/i;
const callbackIntent = /\b(?:callback|call me|call back)\b/i;
const quoteIntent = /\b(?:quot(?:e|es|ing)|book(?:ing)?|appointment|free (?:onsite )?inspection)\b/i;

const chatIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5h10a3.5 3.5 0 0 1 3.5 3.5v6a3.5 3.5 0 0 1-3.5 3.5H10l-4 3v-3.2A3.5 3.5 0 0 1 3.5 14V8A3.5 3.5 0 0 1 7 4.5Z"/><path d="M8 10h8m-8 3h5"/></svg>';
const closeIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';

function suspectsGasLeak(message) {
  return gasWarnings.some(pattern => pattern.test(message));
}

function jobDetails(value) {
  const summary = value.trim();
  const words = summary.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (!words || shortReply.test(words) || genericRequest.test(words) || services.some(service => service.label.toLowerCase() === words)) return '';
  return summary;
}

function jobDetailsFromRequest(message) {
  const introduction = message.match(/\b(?:quot(?:e|es|ing)|callback|appointment|inspection|book(?:ing)?|call me|call back)\b.*?\b(?:about|for|regarding|to)\s+(.+)/i);
  if (introduction) return jobDetails(introduction[1]);
  const statements = message.split(/[.!?,;]\s+/);
  return statements.filter(part => !quoteIntent.test(part) && !callbackIntent.test(part) && !generalQuestion.test(part))
    .map(jobDetails).filter(Boolean).join('. ');
}

export function mountChat() {
  const widget = document.createElement('div');
  widget.className = 'chat-widget';
  widget.innerHTML = `
    <section class="chat-panel" id="hi-flo-chat" role="dialog" aria-labelledby="hi-flo-chat-title" hidden>
      <header class="chat-header">
        <span class="chat-header-mark">${chatIcon}</span>
        <h2 id="hi-flo-chat-title">${chatName}</h2>
        <button class="chat-close" type="button" aria-label="Close ${chatName}">${closeIcon}</button>
      </header>
      <ol class="chat-messages" role="log" aria-live="polite" aria-label="Conversation" tabindex="0"></ol>
      <div class="chat-replies" role="group" aria-label="${chatName} options"></div>
      <form class="chat-composer">
        <label class="chat-sr-only" for="hi-flo-message">Message ${chatName}</label>
        <input id="hi-flo-message" name="message" maxlength="300" placeholder="Describe your plumbing issue" autocomplete="off" required>
        <button class="chat-primary" type="submit">Send</button>
      </form>
      <form class="chat-intake" aria-labelledby="hi-flo-request-title" hidden>
        <h3 id="hi-flo-request-title">Request a callback</h3>
        <div class="chat-fields">
          <label>Name<input name="contactName" autocomplete="name" maxlength="75" required></label>
          <label>Suburb<input name="suburb" autocomplete="address-level2" maxlength="80" required></label>
          <label class="chat-wide">Phone or email<input name="contact" maxlength="130" required></label>
          <label class="chat-wide">Job summary<textarea name="job" rows="2" maxlength="380" required></textarea></label>
        </div>
        <p class="chat-intake-note">We’ll prepare an email with these details for you to send.</p>
        <div class="chat-intake-actions">
          <button class="chat-primary" type="submit">Prepare request</button>
          <button class="chat-cancel" type="button">Cancel</button>
        </div>
      </form>
    </section>
    <button class="chat-launcher" type="button" aria-controls="hi-flo-chat" aria-expanded="false" aria-haspopup="dialog">
      ${chatIcon}<span>${chatName}</span>
    </button>`;
  document.body.append(widget);

  const panel = widget.querySelector('.chat-panel');
  const launcher = widget.querySelector('.chat-launcher');
  const close = widget.querySelector('.chat-close');
  const log = widget.querySelector('.chat-messages');
  const replies = widget.querySelector('.chat-replies');
  const composer = widget.querySelector('.chat-composer');
  const input = composer.elements.message;
  const intake = widget.querySelector('.chat-intake');
  const requestTitle = widget.querySelector('#hi-flo-request-title');
  let waitingForSuburb = false;
  let selectedService;
  let knownSuburb;
  let requestType;
  let lastJobSummary = '';
  let preparedMessage;

  function addMessage(text, { own = false, action, extra } = {}) {
    const item = document.createElement('li');
    item.className = own ? 'chat-message chat-message-user' : 'chat-message';
    const speaker = document.createElement('span');
    speaker.className = 'chat-sr-only';
    speaker.textContent = own ? 'You: ' : `${chatName}: `;
    item.append(speaker, text);
    let link;
    if (action) {
      link = document.createElement('a');
      link.href = action.href;
      link.textContent = action.label;
      item.append(link);
    }
    if (extra) item.append(extra);
    log.append(item);
    log.scrollTop = log.scrollHeight;
    return link ?? item;
  }

  function setOpen(open, moveFocus = true) {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    try {
      sessionStorage.setItem(openKey, String(open));
    } catch {
      // Chat still works when session storage is unavailable.
    }
    if (open) log.scrollTop = log.scrollHeight;
    if (moveFocus) (open ? close : launcher).focus();
  }

  function setOptions(options = mainOptions) {
    replies.innerHTML = options.map(([id, label]) => `<button type="button" data-chat-option="${id}">${label}</button>`).join('');
  }

  function resetOptions() {
    waitingForSuburb = false;
    setOptions();
  }

  function setIntake(active) {
    intake.hidden = !active;
    replies.hidden = active;
    composer.hidden = active;
    log.scrollTop = log.scrollHeight;
  }

  function resetIntake() {
    intake.reset();
    for (const field of intake.elements) {
      if (field.required) field.setCustomValidity('');
    }
  }

  function discardPreparedMessage() {
    preparedMessage?.remove();
    preparedMessage = undefined;
  }

  function beginRequest(type, draft) {
    requestType = type;
    waitingForSuburb = false;
    resetIntake();
    requestTitle.textContent = type === 'quote' ? 'Request a free quote' : 'Request a callback';
    const fields = intake.elements;
    if (draft) {
      preparedMessage.hidden = true;
      selectedService = draft.service;
      fields.contactName.value = draft.name;
      fields.suburb.value = draft.suburb;
      fields.contact.value = draft.contact;
      fields.job.value = draft.summary;
    } else {
      discardPreparedMessage();
      fields.suburb.value = knownSuburb?.name ?? '';
      fields.job.value = lastJobSummary;
      addMessage(type === 'quote'
        ? 'Tell us where the job is and what needs attention. We’ll prepare your free quote request.'
        : 'Leave a phone number or email and a short job summary, and we’ll prepare your callback request.');
    }
    setIntake(true);
    fields.contactName.focus();
  }

  function gasSafety() {
    // NSW Government gas safety guidance for suspected leaks indoors.
    resetOptions();
    return addMessage('If you suspect a gas leak indoors, leave the building immediately. From a safe place, call Triple Zero (000) and ask for Fire and Rescue.', {
      action: { label: 'Call Triple Zero (000)', href: 'tel:000' }
    });
  }

  function showCoverage(match) {
    knownSuburb = match;
    resetOptions();
    if (!match) {
      addMessage('I couldn’t confirm that suburb. Call the team to check availability for your address.', { action: callTeam });
      return;
    }
    const area = match.name === match.region ? match.name : `${match.name} (${match.region})`;
    addMessage(`Yes, ${area} is in our service area. Choose Request free quote to arrange a free onsite inspection.`, {
      action: { label: 'View service areas', href: '/areas/' },
    });
  }

  function askSuburb() {
    waitingForSuburb = true;
    setOptions([backOption]);
    addMessage('Which suburb is the property in?');
    input.focus();
  }

  function selectService(service) {
    if (selectedService && selectedService !== service) lastJobSummary = '';
    selectedService = service;
  }

  function clearJobContext() {
    selectedService = undefined;
    lastJobSummary = '';
  }

  function showService(service) {
    selectService(service);
    waitingForSuburb = false;
    setOptions([...requestOptions, coverageOption, ['services', 'Other services']]);
    addMessage(service.reply, {
      action: { label: `View ${service.label.toLowerCase()} details`, href: `/services/#${service.id}` },
    });
  }

  function showServices() {
    waitingForSuburb = false;
    setOptions([...serviceOptions, backOption]);
    addMessage('What work do you need? Pick a service or describe what’s happening.');
  }

  function replyTo(message) {
    if (suspectsGasLeak(message)) {
      gasSafety().focus();
      return;
    }
    if (urgentWater.test(message)) {
      resetOptions();
      addMessage('For a burst pipe or active flooding, call the team so we can discuss an urgent visit.', { action: callTeam }).focus();
      return;
    }

    const suburb = findCoverage(message);
    const service = services.find(item => item.matches.test(message));
    const asksCallback = callbackIntent.test(message);
    const asksQuote = quoteIntent.test(message);
    if (asksCallback || asksQuote) {
      if (suburb) knownSuburb = suburb;
      if (service) selectService(service);
      const summary = jobDetailsFromRequest(message);
      if (summary) lastJobSummary = summary;
      beginRequest(asksCallback ? 'callback' : 'quote');
      return;
    }

    const asksCoverage = /\b(?:cover(?:ed|age)?|suburbs?|service areas?|do you (?:come|go|work|operate)|are you in)\b/i.test(message)
      || (!service && /\bdo you service\b/i.test(message));
    const checkingSuburb = suburb || (waitingForSuburb && !service);
    if (checkingSuburb) {
      showCoverage(suburb);
    } else if (asksCoverage && !service) {
      const namesPlace = /\b(?:in|near|cover|service)\s+(?!(?:my|this|the|any|your|our|which|and|for)\b)[a-z]+/i.test(message);
      if (namesPlace) showCoverage(null);
      else askSuburb();
    }
    if (service) {
      showService(service);
      if (!generalQuestion.test(message)) lastJobSummary = jobDetails(message) || lastJobSummary;
    } else if (!checkingSuburb && !asksCoverage) {
      const details = !generalQuestion.test(message) && jobDetails(message);
      if (details) {
        lastJobSummary = details;
        setOptions([...requestOptions, coverageOption, ['services', 'Find a service']]);
        addMessage('I can include those details in a quote or callback request. Which would you prefer?');
      } else {
        showServices();
      }
    }
  }

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => setOpen(false));
  widget.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });
  replies.addEventListener('click', event => {
    const button = event.target.closest('[data-chat-option]');
    if (!button) return;
    const option = button.dataset.chatOption;
    if (option !== 'home') addMessage(button.textContent, { own: true });
    switch (option) {
      case 'home':
        clearJobContext();
        resetOptions();
        replies.querySelector('button').focus();
        break;
      case 'services':
        if (selectedService) clearJobContext();
        showServices();
        replies.querySelector('button').focus();
        break;
      case 'coverage':
        askSuburb();
        break;
      case 'quote':
      case 'callback':
        beginRequest(option);
        break;
      default:
        showService(services.find(service => service.id === option));
        replies.querySelector('button').focus();
    }
  });
  composer.addEventListener('submit', event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) return;
    addMessage(message, { own: true });
    input.value = '';
    input.focus();
    replyTo(message);
  });

  intake.querySelector('.chat-cancel').addEventListener('click', () => {
    resetIntake();
    setIntake(false);
    if (preparedMessage) {
      preparedMessage.hidden = false;
      log.scrollTop = log.scrollHeight;
      preparedMessage.querySelector('.chat-edit-request').focus();
    } else {
      input.focus();
    }
  });
  intake.addEventListener('input', event => event.target.setCustomValidity(''));
  intake.addEventListener('submit', event => {
    event.preventDefault();
    const fields = intake.elements;
    if (suspectsGasLeak(fields.job.value)) {
      discardPreparedMessage();
      resetIntake();
      setIntake(false);
      gasSafety().focus();
      return;
    }

    const contact = fields.contact.value.trim();
    const email = emailPattern.test(contact);
    const empty = Array.from(fields).find(field => field.required && !field.value.trim());
    if (empty || (!email && !isValidPhone(contact))) {
      const field = empty ?? fields.contact;
      field.setCustomValidity(empty ? 'Please complete this field.' : 'Enter a valid phone number or email address.');
      field.reportValidity();
      return;
    }
    const summary = jobDetails(fields.job.value);
    if (!summary) {
      fields.job.setCustomValidity('Please describe the job in a few words.');
      fields.job.reportValidity();
      return;
    }
    const draft = {
      name: fields.contactName.value.trim(),
      suburb: fields.suburb.value.trim(),
      contact,
      summary,
      service: selectedService,
    };
    const entries = [
      ['Name', draft.name],
      ['Suburb', draft.suburb],
      [email ? 'Email' : 'Phone', contact],
      ['Service', draft.service?.label ?? ''],
      ['Job summary', draft.summary],
    ];
    const type = requestType;
    const request = type === 'quote' ? 'quote' : 'callback';
    const actions = createEnquiryActions(type === 'quote' ? 'Free plumbing quote' : 'Plumbing callback request', entries);
    const edit = document.createElement('button');
    edit.className = 'chat-edit-request';
    edit.type = 'button';
    edit.textContent = 'Edit request';
    edit.addEventListener('click', () => beginRequest(type, draft));
    actions.append(edit);
    discardPreparedMessage();
    resetIntake();
    setIntake(false);
    resetOptions();
    clearJobContext();
    preparedMessage = addMessage(`Your ${request} request is ready. Send it to Hi Flo Plumbing from your email app.`, { extra: actions });
    (actions.querySelector('a') ?? edit).focus();
  });

  addMessage('Hi, I can help you find a plumbing service, check your suburb or request a free onsite quote.');
  setOptions();
  try {
    if (sessionStorage.getItem(openKey) === 'true') setOpen(true, false);
  } catch {
    // Leave the panel closed when session storage is unavailable.
  }
}
