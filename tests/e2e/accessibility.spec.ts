import AxeBuilder from '@axe-core/playwright';
import { test, expect, rememberConsent } from './fixtures.ts';

const PAGES = ['/', '/en/', '/de/', '/fr/', '/ca/', '/aviso-legal.html', '/politica-privacidad.html', '/politica-cookies.html'];

for (const path of PAGES) {
  test(`${path} no tiene errores de accesibilidad graves (WCAG 2.1 AA)`, async ({ page }) => {
    await rememberConsent(page);
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
  });
}

test('el formulario con errores sigue siendo accesible', async ({ page }) => {
  await rememberConsent(page);
  await page.goto('/#pedir-cita');
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();
  const results = await new AxeBuilder({ page }).include('form[data-intake-form]').analyze();
  expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
});
