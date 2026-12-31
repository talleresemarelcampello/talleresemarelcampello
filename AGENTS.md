# AGENTS.md

Guía para agentes de código (y personas) que trabajen en este repositorio. Léela
entera antes de empezar: basta para trabajar sin pedir más contexto. Las decisiones
de arquitectura y su porqué están en [docs/adr](docs/adr/README.md); el vocabulario,
en [GLOSSARY.md](GLOSSARY.md).

## Qué es

Web de **Talleres EMAR El Campello** (TALLERES EMAR EL CAMPELLO, S.L.U.), taller
mecánico familiar en El Campello (Alicante) desde 1982. Se publica en
**https://talleresemarelcampello.es** con GitHub Pages.

- Web estática con **Astro 7 + TypeScript estricto** (ADR 0001). Sin backend propio.
- Cinco idiomas: castellano (por defecto), inglés, alemán, francés y valenciano
  (`/`, `/en/`, `/de/`, `/fr/`, `/ca/`) (ADR 0005).
- Formulario de entrada con tres tipos (cita, presupuesto, consulta) que llega al correo
  del taller mediante Google Apps Script, con FormSubmit de respaldo (ADR 0002), y
  preparado para crear tarjetas en Trello (ADR 0003).

## Mapa

```
src/config/business.ts   DATOS DE LA EMPRESA (razón social, CIF, dirección, teléfonos, horario) y proveedores
src/config/site.ts       ajustes técnicos: URL, formularios (URL de Apps Script), cookies, redirecciones
src/config/services.ts   catálogo de servicios (ids e iconos)
src/config/sections.ts   anclas de las secciones de la portada
src/i18n/<idioma>.ts     TODOS los textos visibles. es.ts es la referencia
src/i18n/locales.ts      idiomas, rutas y sugerencia de idioma (sin textos)
src/lib/forms/           lógica del formulario: campos, validación, fechas, formato y envío (funciones puras)
src/lib/                 cookies, horario («abierto ahora»), SEO (schema.org) y sitemap
src/scripts/             JavaScript del navegador: formulario, cookies, menú, sugerencia de idioma
src/components/          una sección por componente (TopBar, Hero, TrustBar, Services, Specialties, IntakeForm, Contact…)
src/layouts/             BaseLayout (head, cabecera, pie) y LegalLayout
src/pages/               páginas: portada, [lang]/ (otros idiomas), legales, 404, [redirect] (URLs antiguas), sitemap.xml
src/styles/global.css    tokens de diseño (colores en :root) y estilos comunes
public/                  ficheros tal cual: CNAME, favicon, robots.txt, og-image.jpg
apps-script/             backend del formulario (Google Apps Script) y cómo desplegarlo
tests/unit/              Vitest: lógica pura
tests/apps-script/       Vitest: el Apps Script con dobles de los servicios de Google
tests/build/             Vitest: comprobaciones sobre la web construida (dist/)
tests/e2e/               Playwright: navegador real, escritorio y móvil, accesibilidad con axe
docs/adr/                decisiones de arquitectura
docs/mapeo-web-anterior.md  qué había en la web Jekyll y dónde está ahora
.github/workflows/ci.yml tests en cada PR y publicación al fusionar en master
```

## Comandos

```bash
npm ci                 # instala dependencias (Node 22)
npm run dev            # web en local en http://localhost:4321 con recarga
npm run build          # construye la web en dist/
npm run preview        # sirve dist/ como en producción
npm run check          # tipos (astro check)
npm run lint           # estilo (eslint)
npm test               # tests unitarios y del Apps Script
npm run test:build     # tests sobre dist/ (antes: npm run build)
npm run test:e2e       # tests end-to-end (antes: npm run build; primera vez: npx playwright install chromium)
npm run test:all       # todo lo anterior en orden
```

## Flujo de trabajo y definición de «hecho»

1. **Rama** desde el último `master`, con nombre descriptivo `<área>/<tema>`
   (`feature/…`, `fix/…`, `content/…`, `docs/…`). **Nunca hagas push a `master`.**
2. **Cambia** lo mínimo. Reutiliza lo que existe antes de añadir código o dependencias.
3. **Tests**: toda funcionalidad nueva o cambio de comportamiento lleva su test en el
   nivel adecuado (ADR 0008). Nunca desactives ni debilites un test para poner la CI en verde.
4. **Comprueba** con `npm run test:all`. Si cambia el aspecto, mira la web en
   `npm run preview` a 390 px (móvil) y a escritorio.
5. **Documenta en el mismo PR**: este fichero si cambia el mapa o una regla; un ADR
   nuevo si es una decisión de arquitectura; `GLOSSARY.md` si aparece un término nuevo.
6. **Pull request** contra `master` explicando qué cambia, por qué, de dónde sale cada
   dato nuevo y qué pasos manuales hay (por ejemplo, redesplegar el Apps Script).
7. La CI debe estar en verde. Se fusiona cuando el titular lo pide; al fusionar,
   GitHub Actions publica la web.

## Reglas

1. **Autoría:** commits a nombre de `rcarrata <rcarratalasanchez@gmail.com>`. Ni en
   commits ni en PRs ni en el código aparecen líneas `Co-Authored-By`, firmas ni
   menciones a herramientas de IA (la CI revisa los mensajes de commit).
2. **Idioma:** commits, PRs, comentarios del código y documentación en castellano.
   Los identificadores del código, en inglés (ver equivalencias en `GLOSSARY.md`).
3. **Datos de la empresa:** solo en `src/config/business.ts`. **Nunca inventes datos
   legales** (CIF, Registro Mercantil, direcciones) ni datos del negocio (precios,
   garantías comerciales, servicios, horarios): si faltan, pregunta al titular.
4. **Textos visibles:** nunca escritos en un componente. Van en `src/i18n/es.ts` y en
   los otros cuatro idiomas (TypeScript no compila si falta uno).
5. **Privacidad (ADR 0006):**
   - Nada de otros dominios se carga sin consentimiento: ni fuentes, ni iconos, ni
     analítica, ni vídeos. Los iframes usan `data-consent-src`, no `src`.
   - Una cookie nueva va en `COOKIES` (`src/config/site.ts`) y en la política de cookies.
   - Un proveedor nuevo que reciba datos va en `DATA_PROCESSORS` (`src/config/business.ts`).
   - El formulario mantiene la casilla de privacidad obligatoria y sin marcar.
6. **Formularios:** las reglas (campos, obligatorios, longitudes) están en
   `src/lib/forms/fields.ts` y repetidas en `apps-script/Config.gs`; cambia las dos
   (hay un test que las compara). Si cambias el Apps Script, sube `VERSION`.
7. **Enlaces internos** con rutas absolutas (`/politica-privacidad.html`, `/#contacto`).
   Los tests detectan enlaces y anclas rotos.
8. **URLs públicas:** si una página cambia de URL, añade la antigua a `REDIRECTS`.
9. **Accesibilidad:** un `h1` por página, etiquetas en todos los campos, `alt` en las
   imágenes, foco visible, contraste AA (axe lo comprueba).
10. No uses `alert`, `confirm` ni `prompt`.

## Cómo…

- **Cambiar un texto** → `src/i18n/<idioma>.ts`, en los cinco.
- **Cambiar teléfono, horario o dirección** → `src/config/business.ts` (y el texto del
  horario en `src/i18n/*.ts › contact.hoursText`, `form.fields.slots`, `form.fields.dateHint`
  y `form.errors.closedSlot`, y en `apps-script/Format.gs › ACK` y `Config.gs › closedSlots`).
- **Añadir un servicio** → id en `src/config/services.ts`, icono en
  `src/components/Icon.astro`, textos en `src/i18n/*.ts › services.items`, nombre en
  `apps-script/Format.gs › SERVICE_LABEL` y lista en `apps-script/Config.gs › FORM_RULES.services`.
- **Cambiar una especialidad** (foto, detalle) → `src/components/Specialties.astro` y `src/i18n/*.ts › specialties`.
- **Cambiar colores o tipografía** → variables de `:root` en `src/styles/global.css` (ADR 0007).
- **Conectar el formulario al Apps Script o activar Trello** → `apps-script/README.md`.
- **Añadir una página** → `src/pages/<nombre>.astro` con `BaseLayout`; si debe
  indexarse, añádela a `src/lib/sitemap.ts`.

## Particularidades

- GitHub Pages publica lo que genera GitHub Actions (Settings › Pages › Source: GitHub Actions).
- El reloj de los tests end-to-end está fijado al viernes 18/12/2026; las fechas de
  los tests dependen de eso.
- Las fotos de `src/assets/img/` vienen de la web anterior (banco de imágenes, baja
  resolución). Hay que sustituirlas por fotos reales del taller.
- «Abierto ahora» se calcula con el horario de `business.ts` y no conoce los festivos.

## Preguntas abiertas

- URL del Apps Script desplegado (hasta entonces, FormSubmit).
- Tablero y claves de Trello.
- Fotos reales, enlace a la ficha de Google para reseñas, precios orientativos
  (ver ADR 0009).
