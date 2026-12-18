---
layout: page
locale: es
title: Política de cookies
permalink: /politica-cookies.html
---
{% assign e = site.data.legal.empresa %}
<div class="legal-page" markdown="1">

<div class="text-center">
  <h1 class="section-heading text-uppercase">Política de cookies</h1>
</div>

*Última actualización: {{ site.data.legal.actualizado }}*

## 1. Qué son las cookies

Las cookies son pequeños archivos que una web guarda en tu navegador para recordar información sobre tu visita. Esta política explica qué cookies usa esta web, en cumplimiento del artículo 22.2 de la LSSI-CE y de la Guía sobre el uso de las cookies de la Agencia Española de Protección de Datos.

## 2. Cookies que utiliza esta web

**No utilizamos cookies de analítica ni de publicidad.** Solo usamos las siguientes:

<table>
  <thead>
    <tr><th>Cookie</th><th>Titular</th><th>Finalidad</th><th>Duración</th><th>¿Necesita consentimiento?</th></tr>
  </thead>
  <tbody>
    <tr><td><code>cookieConsent</code></td><td>Propia</td><td>Técnica: recuerda si has aceptado o rechazado las cookies.</td><td>1 año</td><td>No</td></tr>
    <tr><td><code>lang_asked</code>, <code>lang_preference</code></td><td>Propia</td><td>Preferencias: recuerdan el idioma que has elegido para no volver a preguntártelo.</td><td>30 días</td><td>No (las usamos solo cuando eliges idioma)</td></tr>
    <tr><td>Cookies de Google Maps (por ejemplo, <code>NID</code>)</td><td>Google LLC (tercero)</td><td>Mostrar el mapa con la ubicación del taller.</td><td>Según Google (hasta 6 meses)</td><td>Sí: el mapa solo se carga si aceptas las cookies</td></tr>
  </tbody>
</table>

Puedes consultar cómo usa Google la información en su [política de privacidad](https://policies.google.com/privacy?hl=es) y en [cómo utiliza Google las cookies](https://policies.google.com/technologies/cookies?hl=es).

## 3. Cómo aceptar, rechazar o cambiar tu elección

La primera vez que entras en la web te mostramos un aviso en el que puedes **aceptar** o **rechazar** las cookies que necesitan consentimiento. Si las rechazas, la web funciona igual, pero el mapa de Google no se muestra (puedes abrir la ubicación directamente en Google Maps).

Puedes cambiar tu elección en cualquier momento desde el enlace **«Configurar cookies»** del pie de página o pulsando aquí: <a href="#" onclick="window.openCookieSettings && window.openCookieSettings(); return false;">configurar cookies</a>.

También puedes borrar o bloquear las cookies desde la configuración de tu navegador:

- [Google Chrome](https://support.google.com/chrome/answer/95647?hl=es)
- [Mozilla Firefox](https://support.mozilla.org/es/kb/Borrar%20cookies)
- [Safari](https://support.apple.com/es-es/guide/safari/sfri11471/mac)
- [Microsoft Edge](https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09)

## 4. Más información

Para cualquier duda sobre esta política puedes escribirnos a [{{ e.email }}](mailto:{{ e.email }}). El tratamiento de tus datos personales se explica en la [política de privacidad]({{ site.data.legal.paginas.privacidad | relative_url }}).

</div>
