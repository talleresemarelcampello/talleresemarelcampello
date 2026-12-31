import { test, expect, rememberConsent } from './fixtures.ts';

test.beforeEach(async ({ page }) => rememberConsent(page));

const status = (page: import('@playwright/test').Page) => page.locator('.hero [data-opening-status]');

test('en horario: «Abierto ahora» y hora de cierre', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-18T10:00:00+01:00') }); // viernes
  await page.goto('/');
  await expect(status(page)).toHaveAttribute('data-open', 'true');
  await expect(status(page)).toContainText('Abierto ahora');
  await expect(status(page)).toContainText('Cierra a las 15:00');
});

test('fin de semana: «Cerrado» y cuándo abre, en el idioma de la página', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-19T12:00:00+01:00') }); // sábado
  await page.goto('/en/');
  await expect(status(page)).toHaveAttribute('data-open', 'false');
  await expect(status(page)).toContainText('Closed now');
  await expect(status(page)).toContainText('Opens Monday at 08:30');
});

test('las especialidades muestran su detalle y preparan la cita', async ({ page }) => {
  await page.goto('/');
  const tyres = page.locator('[data-specialty="tyres"]');
  await expect(tyres.getByRole('listitem')).toHaveCount(4);
  await tyres.getByRole('link', { name: /Pedir cita/ }).click();
  await expect(page.locator('form[data-intake-form]').getByLabel('Neumáticos')).toBeChecked();
});
