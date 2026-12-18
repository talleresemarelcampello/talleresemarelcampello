/**
 * Base de los tests end-to-end: bloquea cualquier petición fuera de la web
 * (Google Maps, FormSubmit, Apps Script…) para que los tests no dependan de
 * internet ni envíen correos reales. Cada test puede simular esas respuestas.
 */
import { test as base, expect, type Page } from '@playwright/test';

export const test = base.extend<{ externalRequests: string[] }>({
  externalRequests: async ({ page }, use) => {
    const requests: string[] = [];
    await page.route(/^https?:\/\/(?!localhost)/, (route) => {
      requests.push(route.request().url());
      return route.abort();
    });
    await use(requests);
  },
});

export { expect };

/** Guarda la elección de cookies antes de cargar la página, para que el aviso no tape nada. */
export async function rememberConsent(page: Page, choice: 'accepted' | 'rejected' = 'rejected'): Promise<void> {
  await page.context().addCookies([{ name: 'cookieConsent', value: choice, url: 'http://localhost:4321' }]);
}

export function isMobile(page: Page): boolean {
  return (page.viewportSize()?.width ?? 1200) < 960;
}

/** Abre el menú en móvil (en escritorio ya está visible). */
export async function openMenu(page: Page): Promise<void> {
  if (isMobile(page)) await page.getByRole('button', { name: /menú|menu/i }).click();
}
