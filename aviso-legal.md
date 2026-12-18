---
layout: page
locale: es
title: Aviso legal
permalink: /aviso-legal.html
---
{% assign e = site.data.legal.empresa %}
<div class="legal-page" markdown="1">

<div class="text-center">
  <h1 class="section-heading text-uppercase">Aviso legal</h1>
</div>

*Última actualización: {{ site.data.legal.actualizado }}*

## 1. Datos identificativos del titular

En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), te informamos de que este sitio web, accesible en **{{ e.dominio }}**, es titularidad de:

- **Titular:** {{ e.razon_social }}
- **Nombre comercial:** {{ e.nombre_comercial }}
- **CIF:** {{ e.cif }}
- **Domicilio:** {{ e.domicilio }}
- **Teléfono:** [{{ e.telefono }}](tel:{{ e.telefono_enlace }})
- **Correo electrónico:** [{{ e.email }}](mailto:{{ e.email }})
{%- if e.registro_mercantil != "" %}
- **Datos registrales:** {{ e.registro_mercantil }}
{%- endif %}

## 2. Objeto

Este sitio web ofrece información sobre los servicios de taller mecánico que presta {{ e.razon_social }} en El Campello (mecánica general, electricidad, inyección, climatización, Pre-ITV y otros) y permite a los usuarios contactar con el taller por teléfono, WhatsApp, correo electrónico o a través del formulario de contacto.

La navegación por este sitio web te atribuye la condición de usuario e implica la aceptación de este aviso legal. Si no estás de acuerdo con él, te pedimos que no utilices la web.

## 3. Condiciones de uso

El usuario se compromete a hacer un uso adecuado y lícito del sitio web y de sus contenidos, de acuerdo con la legislación vigente, la buena fe y el orden público. Queda prohibido, en particular:

- Utilizar la web con fines ilícitos o lesivos para los derechos e intereses de {{ e.razon_social }} o de terceros.
- Dañar, inutilizar o sobrecargar la web, o impedir su normal funcionamiento.
- Enviar a través del formulario de contacto información falsa o datos de terceros sin su autorización.

## 4. Propiedad intelectual e industrial

Los contenidos de este sitio web (textos, fotografías, logotipos, marcas y demás signos distintivos) pertenecen a {{ e.razon_social }} o a terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual e industrial. Queda prohibida su reproducción, distribución, comunicación pública o transformación sin autorización expresa, salvo para uso personal y privado.

El diseño base de la web utiliza la plantilla de código abierto *Agency Jekyll Theme*, sujeta a su propia licencia.

## 5. Responsabilidad

{{ e.razon_social }} procura que la información publicada sea correcta y esté actualizada, pero no garantiza la ausencia de errores ni se hace responsable de las decisiones tomadas a partir de ella. Los precios y plazos de cualquier reparación se confirman siempre mediante presupuesto en el taller.

{{ e.razon_social }} no se hace responsable de las interrupciones del servicio, errores de conexión o daños causados por virus u otros elementos ajenos a su control, y se reserva el derecho a modificar el contenido y el diseño de la web sin previo aviso.

## 6. Enlaces a sitios de terceros

Esta web contiene enlaces a servicios de terceros (por ejemplo, WhatsApp o Google Maps). {{ e.razon_social }} no controla esos sitios y no se hace responsable de sus contenidos ni de sus políticas de privacidad. Si tienes conocimiento de que algún enlace remite a contenidos ilícitos, te agradeceremos que nos lo comuniques.

## 7. Protección de datos y cookies

El tratamiento de tus datos personales se explica en la [política de privacidad]({{ site.data.legal.paginas.privacidad | relative_url }}) y el uso de cookies en la [política de cookies]({{ site.data.legal.paginas.cookies | relative_url }}).

## 8. Legislación aplicable y jurisdicción

Este aviso legal se rige por la legislación española. Para la resolución de cualquier controversia, las partes se someten a los juzgados y tribunales de Alicante, salvo que la normativa de consumidores y usuarios establezca otro fuero, en cuyo caso será competente el del domicilio del consumidor.

</div>
