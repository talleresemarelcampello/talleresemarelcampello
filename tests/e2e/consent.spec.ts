import { test, expect } from './fixtures.ts';

const banner = '[data-cookie-banner]';
const map = 'iframe[data-consent-src]';

test('sin elección: aviso visible y mapa sin cargar', async ({ page, externalRequests }) => {
  await page.goto('/');
  await expect(page.locator(banner)).toBeVisible();
  await expect(page.locator(map)).toBeHidden();
  await expect(page.locator(map)).not.toHaveAttribute('src', /.+/);
  expect(externalRequests).toEqual([]);
});

test('rechazar: guarda la cookie y el mapa sigue bloqueado', async ({ page, context, externalRequests }) => {
  await page.goto('/');
  await page.locator(banner).getByRole('button', { name: 'Rechazar' }).click();
  await expect(page.locator(banner)).toBeHidden();
  const cookie = (await context.cookies()).find((c) => c.name === 'cookieConsent');
  expect(cookie?.value).toBe('rejected');
  await page.reload();
  await expect(page.locator(banner)).toBeHidden();
  await expect(page.locator('[data-consent-placeholder]')).toBeVisible();
  expect(externalRequests).toEqual([]);
});

test('aceptar desde el mapa: carga el mapa de Google', async ({ page }) => {
  await page.goto('/');
  await page.locator(banner).getByRole('button', { name: 'Rechazar' }).click();
  await page.getByRole('button', { name: 'Aceptar cookies y ver el mapa' }).click();
  await expect(page.locator(map)).toHaveAttribute('src', /^https:\/\/www\.google\.com\/maps\?/);
  await expect(page.locator('[data-consent-placeholder]')).toBeHidden();
});

test('«Configurar cookies» vuelve a mostrar el aviso y permite cambiar de opinión', async ({ page }) => {
  await page.goto('/');
  await page.locator(banner).getByRole('button', { name: 'Aceptar cookies' }).click();
  await expect(page.locator(map)).toHaveAttribute('src', /google/);
  await page.locator('footer').getByRole('button', { name: 'Configurar cookies' }).click();
  await expect(page.locator(banner)).toBeVisible();
  await page.locator(banner).getByRole('button', { name: 'Rechazar' }).click();
  await expect(page.locator(map)).not.toHaveAttribute('src', /.+/);
});

test('la política de cookies también permite cambiar la elección', async ({ page }) => {
  await page.goto('/politica-cookies.html');
  await page.locator(banner).getByRole('button', { name: 'Aceptar cookies' }).click();
  await page.locator('main').getByRole('button', { name: 'configurar cookies' }).click();
  await expect(page.locator(banner)).toBeVisible();
});
