/** Comprobaciones sobre el HTML generado: estructura, SEO y enlaces. */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { REDIRECTS } from '../../src/config/site.ts';
import { HOME_PAGES, CONTENT_PAGES, REDIRECT_PAGES, SITE_DIR, dom, fileForPath, read } from './site.ts';

describe.each(CONTENT_PAGES)('%s', (file) => {
  const doc = dom(file);

  it('tiene idioma, título, descripción y URL canónica', () => {
    expect(doc.documentElement.lang).not.toBe('');
    expect(doc.title.length).toBeGreaterThan(5);
    expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBeTruthy();
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toMatch(
      /^https:\/\/talleresemarelcampello\.es\//,
    );
  });

  it('el logo muestra el nombre completo, con «El Campello» al mismo tamaño', () => {
    const names = [...doc.querySelectorAll('header .logo__name')].map((el) => el.textContent?.trim().toUpperCase());
    expect(names).toEqual(['TALLERES EMAR', 'EL CAMPELLO']);
  });

  it('tiene exactamente un h1', () => {
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
  });

  it('todas las imágenes tienen alt y tamaño', () => {
    for (const img of doc.querySelectorAll('img')) {
      expect(img.hasAttribute('alt')).toBe(true);
      expect(img.getAttribute('width')).toBeTruthy();
      expect(img.getAttribute('height')).toBeTruthy();
    }
  });

  it('todos los campos tienen etiqueta', () => {
    for (const input of doc.querySelectorAll('input:not([type="radio"]):not([type="checkbox"]), textarea, select')) {
      const id = input.getAttribute('id');
      const labelled = (id && doc.querySelector(`label[for="${id}"]`)) || input.closest('label');
      expect(labelled, `campo sin etiqueta: ${input.outerHTML}`).toBeTruthy();
    }
  });

  it('los enlaces internos llevan a páginas o anclas que existen', () => {
    for (const a of doc.querySelectorAll('a[href]')) {
      const href = a.getAttribute('href')!;
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      const [path, hash] = href.split('#');
      const target = path ? fileForPath(path) : file;
      expect(existsSync(join(SITE_DIR, target)), `${href} → ${target}`).toBe(true);
      if (hash) expect(dom(target).getElementById(hash), `ancla #${hash} en ${target}`).not.toBeNull();
    }
  });

  it('los enlaces externos que abren otra pestaña llevan rel="noopener"', () => {
    for (const a of doc.querySelectorAll('a[target="_blank"][href^="http"]')) {
      expect(a.getAttribute('rel')).toContain('noopener');
    }
  });

  it('no usa alert, confirm ni prompt', () => {
    expect(read(file)).not.toMatch(/\b(alert|confirm|prompt)\s*\(/);
  });
});

describe('portadas', () => {
  it.each(HOME_PAGES)('%s enlaza sus versiones en los 5 idiomas (hreflang) y tiene datos estructurados', (file) => {
    const doc = dom(file);
    const langs = [...doc.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.getAttribute('hreflang'));
    expect(langs).toEqual(['es-ES', 'en', 'de', 'fr', 'ca-ES-valencia', 'x-default']);
    const jsonLd = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(jsonLd['@graph'][0]['@type']).toBe('AutoRepair');
  });

  it('el HTML de cada portada pesa menos de 120 KB', () => {
    for (const file of HOME_PAGES) expect(read(file).length).toBeLessThan(120_000);
  });
});

describe('URLs antiguas', () => {
  it('cada redirección existe, no se indexa y apunta a su destino', () => {
    expect(REDIRECT_PAGES.sort()).toEqual(Object.keys(REDIRECTS).map((slug) => `${slug}.html`).sort());
    for (const [slug, target] of Object.entries(REDIRECTS)) {
      const doc = dom(`${slug}.html`);
      expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
      expect(doc.querySelector('meta[http-equiv="refresh"]')?.getAttribute('content')).toBe(`0; url=${target}`);
      expect(existsSync(join(SITE_DIR, fileForPath(target)))).toBe(true);
    }
  });

  it('se mantienen el dominio (CNAME), robots.txt, sitemap y 404', () => {
    expect(read('CNAME').trim()).toBe('talleresemarelcampello.es');
    expect(read('robots.txt')).toContain('Sitemap: https://talleresemarelcampello.es/sitemap.xml');
    expect(read('sitemap.xml')).not.toContain('lopd');
    expect(dom('404.html').querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
  });
});
