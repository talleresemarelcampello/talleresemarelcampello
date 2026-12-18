import { test, expect, rememberConsent } from './fixtures.ts';

test.beforeEach(async ({ page }) => rememberConsent(page));

for (const [link, heading] of [
  ['Aviso legal', 'Aviso legal'],
  ['Política de privacidad', 'Política de privacidad'],
  ['Política de cookies', 'Política de cookies'],
] as const) {
  test(`el pie enlaza «${link}»`, async ({ page }) => {
    await page.goto('/');
    await page.locator('footer').getByRole('link', { name: link }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
  });
}

for (const [oldPath, target] of [
  ['/lopd.html', '/politica-privacidad.html'],
  ['/legal-en.html', '/politica-cookies.html'],
] as const) {
  test(`la URL antigua ${oldPath} redirige`, async ({ page }) => {
    await page.goto(oldPath);
    await expect(page).toHaveURL(new RegExp(`${target}$`));
  });
}

test('página 404 con enlace a la portada', async ({ page }) => {
  const response = await page.goto('/no-existe.html');
  expect(response?.status()).toBe(404);
  await page.getByRole('link', { name: 'Volver al inicio' }).click();
  await expect(page).toHaveURL(/\/$/);
});
