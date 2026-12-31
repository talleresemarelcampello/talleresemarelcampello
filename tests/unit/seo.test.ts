import { describe, expect, it } from 'vitest';
import { BUSINESS } from '../../src/config/business.ts';
import { getDictionary } from '../../src/i18n/index.ts';
import { autoRepairJsonLd } from '../../src/lib/seo.ts';
import { buildSitemap, sitemapUrls } from '../../src/lib/sitemap.ts';

describe('datos estructurados', () => {
  const graph = autoRepairJsonLd('en', getDictionary('en'))['@graph'] as Record<string, any>[];

  it('describen el taller con dirección, teléfono y horario', () => {
    const repair = graph.find((node) => node['@type'] === 'AutoRepair')!;
    expect(repair.url).toBe('https://talleresemarelcampello.es/en/');
    expect(repair.telephone).toBe(BUSINESS.phone.e164);
    expect(repair.address.postalCode).toBe('03560');
    expect(repair.openingHoursSpecification).toEqual([
      expect.objectContaining({ opens: '08:30', closes: '13:30', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'] }),
      expect.objectContaining({ opens: '16:00', closes: '19:15', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'] }),
      expect.objectContaining({ opens: '08:00', closes: '15:00', dayOfWeek: ['Friday'] }),
    ]);
  });

  it('incluyen las preguntas frecuentes del idioma', () => {
    const faq = graph.find((node) => node['@type'] === 'FAQPage')!;
    expect(faq.mainEntity).toHaveLength(getDictionary('en').faq.items.length);
  });
});

describe('sitemap', () => {
  it('contiene las portadas y las páginas legales, sin redirecciones', () => {
    expect(sitemapUrls()).toEqual([
      'https://talleresemarelcampello.es/',
      'https://talleresemarelcampello.es/en/',
      'https://talleresemarelcampello.es/de/',
      'https://talleresemarelcampello.es/fr/',
      'https://talleresemarelcampello.es/ca/',
      'https://talleresemarelcampello.es/aviso-legal.html',
      'https://talleresemarelcampello.es/politica-privacidad.html',
      'https://talleresemarelcampello.es/politica-cookies.html',
    ]);
  });

  it('enlaza las versiones de idioma de la portada', () => {
    expect(buildSitemap()).toContain('hreflang="ca-ES-valencia" href="https://talleresemarelcampello.es/ca/"');
  });
});
