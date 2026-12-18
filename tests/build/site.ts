/** Utilidades para leer la web construida (dist/ o SITE_DIR). */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { JSDOM } from 'jsdom';

export const SITE_DIR = process.env.SITE_DIR ?? join(import.meta.dirname, '..', '..', 'dist');

if (!existsSync(join(SITE_DIR, 'index.html'))) {
  throw new Error(`No hay web construida en ${SITE_DIR}. Ejecuta antes: npm run build`);
}

export function htmlFiles(dir = SITE_DIR): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith('.html') ? [relative(SITE_DIR, path)] : [];
  });
}

export function read(file: string): string {
  return readFileSync(join(SITE_DIR, file), 'utf8');
}

export function dom(file: string): Document {
  return new JSDOM(read(file)).window.document;
}

/** Ruta pública → fichero: "/" → index.html, "/en/" → en/index.html, "/x.html" → x.html. */
export function fileForPath(path: string): string {
  const clean = decodeURIComponent(path.split(/[?#]/)[0] ?? '/');
  const file = clean.endsWith('/') ? `${clean}index.html` : clean;
  return file.replace(/^\//, '');
}

export const HOME_PAGES = ['index.html', 'en/index.html', 'de/index.html', 'fr/index.html', 'ca/index.html'];
export const REDIRECT_PAGES = htmlFiles().filter((f) => read(f).includes('http-equiv="refresh"'));
export const CONTENT_PAGES = htmlFiles().filter((f) => !REDIRECT_PAGES.includes(f));
