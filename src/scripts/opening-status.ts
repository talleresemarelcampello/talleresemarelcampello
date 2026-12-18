/** Rellena los indicadores «Abierto ahora / Cerrado» de la página (OpeningStatus.astro). */
import { BUSINESS } from '../config/business.ts';
import { describeStatus, openingStatus, wallClock, type StatusTexts } from '../lib/opening.ts';

export function initOpeningStatus(root: Document = document, now: () => Date = () => new Date()): void {
  root.querySelectorAll<HTMLElement>('[data-opening-status]').forEach((el) => {
    const texts = JSON.parse(el.dataset.texts ?? '{}') as StatusTexts;
    const status = openingStatus(wallClock(now()), BUSINESS.openingHours);
    const { label, detail } = describeStatus(status, texts, el.dataset.locale ?? 'es');
    el.querySelector('[data-status-label]')!.textContent = label;
    el.querySelector('[data-status-detail]')!.textContent = detail;
    el.dataset.open = String(status.open);
    el.hidden = false;
  });
}
