/**
 * Consentimiento de cookies en el navegador: muestra el aviso, guarda la
 * elección y activa o desactiva los contenidos de terceros (mapa de Google).
 */
import { consentCookie, getConsent, type ConsentChoice } from '../lib/consent.ts';

function applyChoice(root: Document, choice: ConsentChoice): void {
  const accepted = choice === 'accepted';
  root.querySelectorAll<HTMLIFrameElement>('iframe[data-consent-src]').forEach((frame) => {
    if (accepted && !frame.getAttribute('src')) frame.src = frame.dataset.consentSrc ?? '';
    if (!accepted) frame.removeAttribute('src');
    frame.hidden = !accepted;
  });
  root.querySelectorAll<HTMLElement>('[data-consent-placeholder]').forEach((el) => {
    el.hidden = accepted;
  });
}

export function initConsent(root: Document = document): void {
  const banner = root.querySelector<HTMLElement>('[data-cookie-banner]');
  if (!banner) return;

  const choose = (choice: ConsentChoice) => {
    root.cookie = consentCookie(choice);
    applyChoice(root, choice);
    banner.hidden = true;
  };

  const current = getConsent(root.cookie);
  if (current) applyChoice(root, current);
  else banner.hidden = false;

  root.addEventListener('click', (event) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>(
      '[data-consent-accept], [data-consent-reject], [data-cookie-settings]',
    );
    if (!target) return;
    if (target.hasAttribute('data-consent-accept')) choose('accepted');
    else if (target.hasAttribute('data-consent-reject')) choose('rejected');
    else {
      banner.hidden = false;
      banner.querySelector<HTMLButtonElement>('[data-consent-accept]')?.focus();
    }
  });
}
