/**
 * Comportamiento del formulario de entrada en el navegador: cambiar de tipo,
 * validar, mostrar errores accesibles y enviar. La lógica de negocio está en
 * src/lib/forms (probada con tests unitarios); aquí solo se conecta con el DOM.
 */
import { FORMS } from '../config/site.ts';
import { addDays, toIsoDate } from '../lib/forms/dates.ts';
import { fieldIds } from '../lib/forms/dom.ts';
import { FIELD_NAMES, isFormKind, isRequired, isVisible, type FieldName, type FormKind } from '../lib/forms/fields.ts';
import { createTransport, type Transport } from '../lib/forms/transport.ts';
import { validateSubmission, type ErrorCode, type FieldErrors, type RawSubmission } from '../lib/forms/validation.ts';

type Messages = Record<ErrorCode, string>;

interface FormElements {
  form: HTMLFormElement;
  summary: HTMLElement;
  failure: HTMLElement;
  success: HTMLElement;
  submit: HTMLButtonElement;
  submitLabel: HTMLElement;
}

function findElements(root: Document): FormElements | null {
  const form = root.querySelector<HTMLFormElement>('[data-intake-form]');
  const card = form?.parentElement;
  if (!form || !card) return null;
  const pick = <T extends HTMLElement>(scope: ParentNode, selector: string) => scope.querySelector<T>(selector);
  const summary = pick<HTMLElement>(form, '[data-error-summary]');
  const failure = pick<HTMLElement>(form, '[data-form-failure]');
  const success = pick<HTMLElement>(card, '[data-form-success]');
  const submit = pick<HTMLButtonElement>(form, '[data-submit]');
  const submitLabel = pick<HTMLElement>(form, '[data-submit-label]');
  if (!summary || !failure || !success || !submit || !submitLabel) return null;
  return { form, summary, failure, success, submit, submitLabel };
}

function currentKind(form: HTMLFormElement): FormKind {
  const value = new FormData(form).get('kind');
  return isFormKind(value) ? value : 'appointment';
}

function controlsOf(form: HTMLFormElement, field: FieldName): HTMLInputElement[] {
  return [...form.querySelectorAll<HTMLInputElement>(`[name="${field}"]`)];
}

/** Muestra solo los campos del tipo elegido y marca los obligatorios. */
export function applyKind(form: HTMLFormElement, kind: FormKind): void {
  for (const field of FIELD_NAMES) {
    const wrapper = form.querySelector<HTMLElement>(`[data-field="${field}"]`);
    if (!wrapper) continue;
    const visible = isVisible(kind, field);
    const required = isRequired(kind, field);
    wrapper.hidden = !visible;
    wrapper.querySelector<HTMLElement>('[data-optional]')?.toggleAttribute('hidden', required);
    for (const control of controlsOf(form, field)) {
      control.disabled = !visible;
      if (control.type !== 'checkbox' && control.type !== 'radio') control.required = required;
    }
  }
  form.querySelectorAll<HTMLElement>('[data-group]').forEach((group) => {
    group.hidden = ![...group.querySelectorAll<HTMLElement>('[data-field]')].some((el) => !el.hidden);
  });
}

function readForm(form: HTMLFormElement): RawSubmission {
  const data = new FormData(form);
  return {
    kind: data.get('kind'),
    lang: form.dataset.locale,
    name: data.get('name'),
    phone: data.get('phone'),
    email: data.get('email'),
    plate: data.get('plate'),
    vehicle: data.get('vehicle'),
    mileage: data.get('mileage'),
    services: data.getAll('services'),
    date: data.get('date'),
    slot: data.get('slot'),
    pickup: data.get('pickup') === 'true',
    message: data.get('message'),
    privacy: data.get('privacy') === 'true',
  };
}

function clearErrors(els: FormElements): void {
  els.summary.hidden = true;
  els.summary.querySelector('ul')?.replaceChildren();
  els.form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  els.form.querySelectorAll('[data-error-for]').forEach((el) => (el.textContent = ''));
}

function showErrors(els: FormElements, errors: FieldErrors, messages: Messages): void {
  const list = els.summary.querySelector('ul');
  for (const field of FIELD_NAMES) {
    const code = errors[field];
    if (!code) continue;
    const message = messages[code];
    const errorEl = els.form.querySelector(`[data-error-for="${field}"]`);
    if (errorEl) errorEl.textContent = message;
    controlsOf(els.form, field).forEach((control) => control.setAttribute('aria-invalid', 'true'));

    const label = els.form.querySelector(`[data-field="${field}"] .field__label`)?.textContent?.trim();
    const item = document.createElement('li');
    const link = document.createElement('a');
    const target = controlsOf(els.form, field)[0];
    link.href = `#${target?.id || fieldIds(field).input}`;
    link.textContent = label ? `${label.replace(/\s*\(.*\)$/, '')}: ${message}` : message;
    link.addEventListener('click', (event) => {
      event.preventDefault();
      target?.focus();
    });
    item.append(link);
    list?.append(item);
  }
  els.summary.hidden = false;
  els.summary.focus();
}

function setSending(els: FormElements, sending: boolean, idleLabel: string): void {
  els.submit.disabled = sending;
  els.submitLabel.textContent = sending ? (els.form.dataset.sending ?? idleLabel) : idleLabel;
}

function showSuccess(els: FormElements): void {
  els.form.hidden = true;
  els.success.hidden = false;
  els.success.focus();
}

/** Prepara el tipo de formulario y el servicio desde los botones "Pedir cita" de la página. */
function wirePreselection(root: Document, form: HTMLFormElement): void {
  root.addEventListener('click', (event) => {
    const trigger = (event.target as HTMLElement).closest<HTMLElement>('[data-book-kind]');
    if (!trigger) return;
    const kind = trigger.dataset.bookKind;
    if (isFormKind(kind)) {
      const radio = form.querySelector<HTMLInputElement>(`input[name="kind"][value="${kind}"]`);
      if (radio) radio.checked = true;
      applyKind(form, kind);
    }
    const service = trigger.dataset.bookService;
    if (service) {
      const box = form.querySelector<HTMLInputElement>(`input[name="services"][value="${service}"]`);
      if (box) box.checked = true;
    }
  });
}

export function initIntakeForm(
  root: Document = document,
  transport: Transport = createTransport(FORMS, (input, init) => fetch(input, init)),
  now: () => Date = () => new Date(),
): void {
  const els = findElements(root);
  if (!els) return;
  const { form } = els;
  const messages = JSON.parse(form.dataset.errors ?? '{}') as Messages;
  const idleLabel = els.submitLabel.textContent ?? '';
  const openedAt = now().getTime();

  const today = toIsoDate(now());
  const dateInput = form.querySelector<HTMLInputElement>('input[name="date"]');
  if (dateInput) {
    dateInput.min = addDays(today, 1);
    dateInput.max = addDays(today, FORMS.maxDaysAhead);
  }

  applyKind(form, currentKind(form));
  form.addEventListener('change', (event) => {
    if ((event.target as HTMLInputElement).name === 'kind') {
      clearErrors(els);
      applyKind(form, currentKind(form));
    }
  });
  wirePreselection(root, form);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors(els);
    els.failure.hidden = true;

    const result = validateSubmission(readForm(form), toIsoDate(now()));
    if (!result.ok) {
      showErrors(els, result.errors, messages);
      return;
    }

    const honeypot = String(new FormData(form).get('_honey') ?? '');
    const elapsedMs = now().getTime() - openedAt;
    if (honeypot || elapsedMs < FORMS.minFillSeconds * 1000) {
      // Probable robot: se le muestra éxito sin enviar nada.
      showSuccess(els);
      return;
    }

    setSending(els, true, idleLabel);
    try {
      await transport.send(result.submission, { honeypot, elapsedMs });
      showSuccess(els);
    } catch {
      els.failure.hidden = false;
      els.failure.focus();
    } finally {
      setSending(els, false, idleLabel);
    }
  });

  els.success.querySelector('[data-form-reset]')?.addEventListener('click', () => {
    form.reset();
    applyKind(form, currentKind(form));
    els.success.hidden = true;
    form.hidden = false;
    form.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
  });
}
