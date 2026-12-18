# Mapeo de la web anterior a la nueva

Qué había en la web Jekyll (hasta el PR #4) y dónde está ahora. Nada del contenido
anterior se ha perdido; lo que se ha quitado se explica en la última columna.

| Web anterior | Web nueva | Notas |
|---|---|---|
| Menú: Servicios, Especialidades, Nosotros, Contacto + idioma | `Header.astro` + `LanguageSwitcher.astro` | Añade «Cómo trabajamos», «Preguntas», teléfono y botón «Pedir cita» siempre visibles |
| — | `TopBar.astro` | Nuevo: «Abierto ahora / Cerrado», horario, dirección y WhatsApp |
| Cabecera «Servicio rápido y profesional / Especialistas en automoción» | `Hero.astro` | Titular nuevo, pedir cita, pedir presupuesto, llamar, estado de apertura, sello AD Parts |
| — | `TrustBar.astro` | Nuevo: desde 1982, AD Parts, garantía legal, presupuesto antes de reparar |
| Servicios (9) | `Services.astro` + `services.items` | Mismos 9 servicios y textos; cada uno con «Pedir cita» que preselecciona el servicio |
| Especialidades (6 fotos con ventana emergente y lista) | `Specialties.astro` + `specialties.items` | Mismas 6 especialidades, fotos y listas, ahora visibles sin ventanas emergentes |
| — | `Process.astro` | Nuevo: cómo trabajamos en 4 pasos |
| Nosotros (texto de 1982, AD Parts) | `About.astro` | Mismo texto en párrafos, logotipo AD Parts y valores |
| Contacto: formulario simple (nombre, correo, teléfono, mensaje) | `IntakeForm.astro` | Tres tipos (cita, presupuesto, consulta) con datos del vehículo, día y franja; ADR 0002 |
| — | `Faq.astro` | Nuevo: 6 preguntas frecuentes |
| — | `Callout.astro` | Nuevo: llamar o WhatsApp |
| Datos de contacto + mapa con consentimiento | `Contact.astro` | Igual, con correo y enlace a Google Maps si se rechazan las cookies |
| Pie con enlaces legales y «Configurar cookies» | `Footer.astro` | Igual, con logotipo, contacto y horario |
| Botón flotante de WhatsApp | `FloatingContact.astro` | Añade botón de llamada en móvil |
| Banner de cookies | `CookieBanner.astro` + `src/scripts/consent.ts` | Mismo comportamiento y misma cookie `cookieConsent` |
| Sugerencia de idioma (`lang_preference`) | `LanguageSuggestion.astro` | Mismo comportamiento y cookie |
| Aviso legal, privacidad, cookies | `src/pages/*.astro` | Mismo texto; privacidad actualizada con los nuevos campos y Google Apps Script |
| Redirecciones `legal*.html`, `lopd*.html` | `src/pages/[redirect].astro` | Mismas URLs |
| `_data/legal.yml` | `src/config/business.ts` | Mismos datos (CIF, Registro Mercantil, dirección…) |
| `_data/sitetext.yml`, `_data/navigation.yml` | `src/i18n/*.ts` | Mismos 5 idiomas; ahora con tipos |
| Imágenes de equipo, timeline y logos de clientes de la plantilla | — | No se mostraban en la web; eran de la plantilla |
| Bootstrap, jQuery, Font Awesome | — | Sustituidos por CSS propio e iconos SVG |
| Naranja `#ff6900` | Azul marino + azul intenso | ADR 0007 |
