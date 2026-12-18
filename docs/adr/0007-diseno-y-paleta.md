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
- Estructura de la portada pensada para convertir visitas en citas: titular claro,
  tres acciones (pedir cita, pedir presupuesto, llamar), ventajas, servicios con botón
  «Pedir cita» que preselecciona el servicio, cómo trabajamos, quiénes somos,
  formulario, preguntas frecuentes y contacto con mapa. WhatsApp y llamada fijos en móvil.
- Accesibilidad WCAG 2.1 AA comprobada con axe en los tests end-to-end.

## Consecuencias

- Cambiar el color de toda la web = cambiar las variables de `:root`.
- Las fotos actuales son de banco de imágenes y de baja resolución. Lo ideal es
  sustituirlas por fotos reales del taller y del equipo (ADR 0009).
