# 0007. Nuevo diseño: azul marino y azul intenso, sin naranja

- Estado: Aceptado
- Fecha: 2026-12-18

## Contexto

El diseño anterior era la plantilla «Agency» con un naranja `#ff6900` que al titular
no le gusta. Las webs de talleres grandes (Bosch Car Service, Norauto, Midas) usan
diseños limpios, con mucho blanco, un color de marca fuerte y llamadas a la acción
muy visibles (pedir cita, llamar).

## Decisión

- Paleta definida en variables CSS al principio de `src/styles/global.css`:
  - Azul marino `--color-navy-800: #0f2747` / `--color-navy-900: #0a1a33` (cabecera
    de portada, pie, aviso de cookies): transmite confianza y oficio.
  - Azul intenso `--color-primary: #1d4ed8` (botones y enlaces), con contraste AA sobre blanco.
  - Azul cielo `--color-sky: #7cc4ff` para detalles sobre fondo oscuro.
  - Grises neutros para texto y fondos alternos.
- Tipografía Inter (variable, autoalojada).
- Estructura de la portada pensada para convertir visitas en citas, como en las webs
  de las redes grandes:
  1. Barra superior con «Abierto ahora / Cerrado» (hora de Madrid, `src/lib/opening.ts`),
     horario, dirección y WhatsApp.
  2. Cabecera con logotipo propio (escudo con llave, `Logo.astro`), menú, idioma,
     teléfono y «Pedir cita».
  3. Portada a dos columnas: titular, pedir cita, pedir presupuesto, teléfono grande y
     estado de apertura; foto con el sello de taller autorizado AD Parts.
  4. Franja de confianza: desde 1982, AD Parts, garantía, presupuesto antes de reparar.
  5. Servicios (9) con «Pedir cita» que preselecciona el servicio.
  6. Especialidades (6) con foto, detalle y «Pedir cita».
  7. Cómo trabajamos (sección oscura), quiénes somos, formulario, preguntas
     frecuentes, llamada a la acción (llamar/WhatsApp) y contacto con mapa.
  8. WhatsApp fijo siempre y botón de llamada fijo en móvil.
- El contenido de la web anterior está todo recogido: ver `docs/mapeo-web-anterior.md`.
- Accesibilidad WCAG 2.1 AA comprobada con axe en los tests end-to-end.

## Consecuencias

- Cambiar el color de toda la web = cambiar las variables de `:root`.
- Las fotos actuales son de banco de imágenes y de baja resolución. Lo ideal es
  sustituirlas por fotos reales del taller y del equipo (ADR 0009).
