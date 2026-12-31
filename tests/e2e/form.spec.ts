import type { Page, Request } from '@playwright/test';
import { test, expect, rememberConsent } from './fixtures.ts';

const FORMSUBMIT = 'https://formsubmit.co/ajax/**';

/** Viernes 18/12/2026 a las 10:00: el primer día que se puede pedir es el lunes 21. */
async function openForm(page: Page, path = '/') {
  await rememberConsent(page);
  await page.clock.install({ time: new Date('2026-12-18T10:00:00') });
  await page.goto(`${path}#pedir-cita`);
  return page.locator('form[data-intake-form]');
}

/** Simula FormSubmit y guarda lo que recibe. */
async function fakeFormSubmit(page: Page, success = true) {
  const received: Request[] = [];
  await page.route(FORMSUBMIT, async (route) => {
    received.push(route.request());
    await route.fulfill({ json: { success: success ? 'true' : 'false' } });
  });
  return received;
}

async function fillAppointment(page: Page) {
  const form = page.locator('form[data-intake-form]');
  await form.getByLabel('Nombre y apellidos').fill('Ana García');
  await form.getByLabel('Teléfono').fill('600 123 456');
  await form.getByLabel('Correo electrónico').fill('ana@example.com');
  await form.getByLabel('Matrícula').fill('1234 abc');
  await form.getByLabel('Marca y modelo').fill('Seat León');
  await form.getByLabel('Climatización').check();
  await form.getByLabel('Día preferido').fill('2026-12-21');
  await form.getByLabel('Mañana (8:30–13:30)').check();
  await form.getByLabel(/Quiero que recojáis el coche/).check();
  await form.getByLabel(/He leído y acepto/).check();
}

test('cada tipo de solicitud muestra sus campos', async ({ page }) => {
  const form = await openForm(page);
  await expect(form.getByLabel('Matrícula')).toBeVisible();
  await expect(form.getByLabel('Día preferido')).toBeVisible();
  await expect(form.getByLabel('Kilómetros aproximados')).toBeHidden();

  await form.getByRole('radio', { name: 'Presupuesto' }).check();
  await expect(form.getByLabel('Kilómetros aproximados')).toBeVisible();
  await expect(form.getByLabel('Día preferido')).toBeHidden();
  await expect(form.locator('[data-field="plate"] [data-optional]')).toBeVisible();

  await form.getByRole('radio', { name: 'Consulta' }).check();
  await expect(form.getByLabel('Matrícula')).toBeHidden();
  await expect(form.locator('[data-group="vehicle"]')).toBeHidden();
  await expect(form.locator('[data-field="message"] [data-optional]')).toBeHidden();
});

test('el día solo se puede elegir desde mañana y hasta 90 días', async ({ page }) => {
  const form = await openForm(page);
  await expect(form.getByLabel('Día preferido')).toHaveAttribute('min', '2026-12-19');
  await expect(form.getByLabel('Día preferido')).toHaveAttribute('max', '2027-03-18');
});

test('errores: resumen accesible, campos marcados y sin enviar nada', async ({ page }) => {
  const received = await fakeFormSubmit(page);
  const form = await openForm(page);
  await form.getByLabel('Teléfono').fill('123');
  await form.getByLabel('Día preferido').fill('2026-12-19');
  await form.getByRole('button', { name: 'Enviar solicitud' }).click();

  const summary = form.locator('[data-error-summary]');
  await expect(summary).toBeVisible();
  await expect(summary).toBeFocused();
  await expect(form.getByLabel('Nombre y apellidos')).toHaveAttribute('aria-invalid', 'true');
  await expect(form.locator('[data-error-for="phone"]')).toHaveText(/teléfono válido/);
  await expect(form.locator('[data-error-for="date"]')).toHaveText('Ese día el taller está cerrado. Elige de lunes a viernes.');
  await expect(form.locator('[data-error-for="privacy"]')).toHaveText(/política de privacidad/);

  await summary.getByRole('link', { name: /Nombre y apellidos/ }).click();
  await expect(form.getByLabel('Nombre y apellidos')).toBeFocused();
  expect(received).toHaveLength(0);
});

test('pedir cita: envía la solicitud completa y muestra la confirmación', async ({ page }) => {
  const received = await fakeFormSubmit(page);
  await openForm(page);
  await fillAppointment(page);
  await page.clock.fastForward(10_000);
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();

  await expect(page.getByRole('heading', { name: '¡Solicitud enviada!' })).toBeVisible();
  expect(received).toHaveLength(1);
  expect(received[0]!.postDataJSON()).toMatchObject({
    _subject: 'Web · Cita · Ana García · 1234ABC · 21/12/2026',
    _replyto: 'ana@example.com',
    Teléfono: '600123456',
    Servicios: 'Climatización',
    'Día preferido': '21/12/2026',
    Franja: 'Mañana (8:30–13:30)',
    'Recogida del vehículo': 'Sí',
    'Idioma del cliente': 'Español',
  });

  await page.getByRole('button', { name: 'Enviar otra solicitud' }).click();
  await expect(page.getByLabel('Nombre y apellidos')).toHaveValue('');
});

test('presupuesto en inglés: los textos cambian y el correo llega en castellano', async ({ page }) => {
  const received = await fakeFormSubmit(page);
  const form = await openForm(page, '/en/');
  await form.getByRole('radio', { name: 'Quote' }).check();
  await form.getByLabel('Full name').fill('John Smith');
  await form.getByLabel('Phone').fill('+44 7700 900123');
  await form.getByLabel('Make and model').fill('Ford Focus');
  await form.getByLabel('Approximate mileage (km)').fill('120.000');
  await form.getByLabel('Tyres').check();
  await form.getByLabel('Tell us what you need').fill('Four new tyres, please.');
  await form.getByLabel(/I have read and accept/).check();
  await page.clock.fastForward(10_000);
  await form.getByRole('button', { name: 'Send request' }).click();

  await expect(page.getByRole('heading', { name: 'Request sent!' })).toBeVisible();
  expect(received[0]!.postDataJSON()).toMatchObject({
    _subject: 'Web · Presupuesto · John Smith · Ford Focus',
    Kilómetros: '120000',
    Servicios: 'Neumáticos',
    Mensaje: 'Four new tyres, please.',
    'Idioma del cliente': 'English',
  });
});

test('los botones «Pedir cita» de cada servicio preparan el formulario', async ({ page }) => {
  await openForm(page);
  await page.locator('[data-service-card="preItv"] a').click();
  const form = page.locator('form[data-intake-form]');
  await expect(form.getByLabel('Pre-ITV')).toBeChecked();
  await expect(form.getByRole('radio', { name: 'Pedir cita' })).toBeChecked();

  await page.locator('.hero').getByRole('link', { name: 'Pedir presupuesto' }).click();
  await expect(form.getByRole('radio', { name: 'Presupuesto' })).toBeChecked();
  await expect(form.getByLabel('Kilómetros aproximados')).toBeVisible();
});

test('si el envío falla, se ofrece llamar por teléfono', async ({ page }) => {
  await fakeFormSubmit(page, false);
  await openForm(page);
  await fillAppointment(page);
  await page.clock.fastForward(10_000);
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();

  const failure = page.locator('[data-form-failure]');
  await expect(failure).toBeVisible();
  await expect(failure.getByRole('link', { name: '965 630 331' })).toHaveAttribute('href', 'tel:+34965630331');
  await expect(page.getByRole('button', { name: 'Enviar solicitud' })).toBeEnabled();
});

test('antispam: un envío instantáneo no sale de la web', async ({ page }) => {
  const received = await fakeFormSubmit(page);
  await openForm(page);
  await page.clock.pauseAt(new Date('2026-12-18T10:00:01')); // el reloj no avanza: envío "instantáneo"
  await fillAppointment(page);
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();
  await expect(page.getByRole('heading', { name: '¡Solicitud enviada!' })).toBeVisible();
  expect(received).toHaveLength(0);
});

test('antispam: con el campo trampa relleno no sale de la web', async ({ page }) => {
  const received = await fakeFormSubmit(page);
  await openForm(page);
  await fillAppointment(page);
  await page.locator('input[name="_honey"]').evaluate((input: HTMLInputElement) => (input.value = 'http://spam'));
  await page.clock.fastForward(10_000);
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();
  await expect(page.getByRole('heading', { name: '¡Solicitud enviada!' })).toBeVisible();
  expect(received).toHaveLength(0);
});
