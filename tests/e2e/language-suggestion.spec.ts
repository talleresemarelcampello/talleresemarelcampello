import { test, expect, rememberConsent } from './fixtures.ts';

test.use({ locale: 'fr-FR' });

test.beforeEach(async ({ page }) => rememberConsent(page));

test('sugiere el idioma del navegador y lo recuerda al aceptarlo', async ({ page, context }) => {
  await page.goto('/');
  const bar = page.locator('[data-lang-suggestion]');
  await expect(bar).toContainText('Ce site est aussi disponible en français.');
  await bar.getByRole('button', { name: 'Voir en français' }).click();
  await expect(page).toHaveURL(/\/fr\/$/);
  expect((await context.cookies()).find((c) => c.name === 'lang_preference')?.value).toBe('fr');
});

test('«seguir en castellano» oculta la sugerencia y no vuelve a salir', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-lang-suggestion]').getByRole('button', { name: 'Rester en espagnol' }).click();
  await expect(page.locator('[data-lang-suggestion]')).toBeHidden();
  await page.reload();
  await expect(page.locator('[data-lang-suggestion]')).toBeHidden();
});
