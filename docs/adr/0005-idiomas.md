# 0005. Cinco idiomas con diccionarios TypeScript y las URLs de siempre

- Estado: Aceptado
- Fecha: 2026-12-18

## Contexto

La web estaba en castellano, inglés, alemán, francés y valenciano, con los textos en
un YAML de casi mil líneas donde era fácil olvidar una traducción. El Campello
tiene mucho residente y turista extranjero, así que los idiomas se mantienen.

## Decisión

- Un fichero por idioma en `src/i18n/` (`es.ts`, `en.ts`, `de.ts`, `fr.ts`, `ca.ts`).
  `es.ts` es la referencia; los demás tienen el tipo `Dictionary` (= forma de `es`),
  así que **TypeScript no compila si falta o sobra una clave**.
  `tests/unit/i18n.test.ts` además comprueba listas del mismo tamaño y textos no vacíos.
- URLs: `/` (castellano), `/en/`, `/de/`, `/fr/`, `/ca/`, iguales que antes.
  `hreflang` en cada portada y en el sitemap.
- Páginas legales solo en castellano (versión vinculante), con un aviso en el pie
  de los demás idiomas.
- En la portada en castellano, si el navegador está en otro de los idiomas, se muestra
  una sugerencia no bloqueante; la elección se recuerda 30 días (`lang_preference`).
- El correo que recibe el taller siempre está en castellano; el acuse al cliente, en su idioma.
- `src/i18n/locales.ts` no importa los textos, para que el JavaScript del navegador
  no cargue los cinco diccionarios.

## Consecuencias

- Añadir un texto = añadirlo en los cinco ficheros (el compilador avisa).
- Añadir un idioma = un fichero nuevo, añadirlo a `LOCALES`, a `ACK` en
  `apps-script/Format.gs` y a `FORM_RULES.langs`.
