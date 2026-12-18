import { test, expect, openMenu, rememberConsent } from './fixtures.ts';

const HOMES = [
  { path: '/', lang: 'es-ES', h1: 'Tu coche, en manos de confianza' },
  { path: '/en/', lang: 'en', h1: 'Your car in trusted hands' },
  { path: '/de/', lang: 'de', h1: 'Ihr Auto in vertrauensvollen Händen' },
  { path: '/fr/', lang: 'fr', h1: 'Votre voiture entre de bonnes mains' },
  { path: '/ca/', lang: 'ca-ES-valencia', h1: 'El teu cotxe, en mans de confiança' },
];

test.beforeEach(async ({ page, externalRequests }) => {
  void externalRequests;
  await rememberConsent(page);
});

for (const home of HOMES) {
  test(`portada ${home.path}: idioma, titular, servicios y contacto`, async ({ page }) => {
    await page.goto(home.path);
    await expect(page.locator('html')).toHaveAttribute('lang', home.lang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(home.h1);
    await expect(page.locator('[data-service-card]')).toHaveCount(9);
    await expect(page.locator('a[href="tel:+34965630331"]:visible').first()).toBeVisible();
  });
}

test('el menú lleva a cada sección', async ({ page }) => {
  await page.goto('/');
  await openMenu(page);
  await page.getByRole('navigation', { name: 'Menú' }).getByRole('link', { name: 'Preguntas' }).click();
  await expect(page).toHaveURL(/#preguntas$/);
  await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeInViewport();
});

test('el selector de idioma cambia de portada', async ({ page }) => {
  await page.goto('/');
  await openMenu(page);
  await page.locator('[data-lang-switcher] summary').click();
  await page.getByRole('link', { name: 'Deutsch' }).click();
  await expect(page).toHaveURL(/\/de\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ihr Auto in vertrauensvollen Händen');
});

test('las preguntas frecuentes se despliegan', async ({ page }) => {
  await page.goto('/');
  const question = page.locator('details.faq__item').first();
  await question.locator('summary').click();
  await expect(question.locator('p')).toBeVisible();
});

test('botón flotante de WhatsApp con el número del taller', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-whatsapp-float]')).toHaveAttribute('href', 'https://wa.me/34667640479');
});

test('menú móvil: se abre, se cierra con Escape y al elegir enlace', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 1200) >= 960, 'solo en móvil');
  await page.goto('/');
  const toggle = page.locator('[data-menu-toggle]');
  const nav = page.locator('#site-nav');
  await expect(nav).toBeHidden();
  await toggle.click();
  await expect(nav).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await toggle.click();
  await nav.getByRole('link', { name: 'Servicios' }).click();
  await expect(nav).toBeHidden();
});
