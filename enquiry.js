import { email, formatEnquiry } from './business.js';

export function createEnquiryActions(subject, entries) {
  const body = formatEnquiry(entries);
  const actions = document.createElement('div');
  actions.className = 'enquiry-actions';

  const draft = document.createElement('a');
  draft.className = 'text-link';
  draft.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  draft.textContent = 'Open email draft';

  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'View email details';
  const message = document.createElement('textarea');
  message.setAttribute('aria-label', 'Email details to copy');
  message.readOnly = true;
  message.rows = 5;
  message.value = `To: ${email}\nSubject: ${subject}\n\n${body}`;
  details.append(summary, message);
  actions.append(draft, details);
  return actions;
}
