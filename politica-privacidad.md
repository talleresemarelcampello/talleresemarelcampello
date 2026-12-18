---
layout: page
locale: es
title: Política de privacidad
permalink: /politica-privacidad.html
---
{% assign e = site.data.legal.empresa %}
<div class="legal-page" markdown="1">

<div class="text-center">
  <h1 class="section-heading text-uppercase">Política de privacidad</h1>
</div>

*Última actualización: {{ site.data.legal.actualizado }}*

En esta política te explicamos cómo tratamos los datos personales que nos facilitas a través de esta web, conforme al Reglamento (UE) 2016/679 General de Protección de Datos (RGPD) y a la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).

## 1. Responsable del tratamiento

- **Responsable:** {{ e.razon_social }}
- **CIF:** {{ e.cif }}
- **Domicilio:** {{ e.domicilio }}
- **Teléfono:** [{{ e.telefono }}](tel:{{ e.telefono_enlace }})
- **Correo electrónico:** [{{ e.email }}](mailto:{{ e.email }})

## 2. Qué datos tratamos

- **Formulario de contacto:** nombre, correo electrónico, teléfono y el mensaje que escribas (por ejemplo, la descripción de la avería de tu vehículo).
- **Contacto directo:** los datos que nos facilites si nos llamas, nos escribes por correo electrónico o por WhatsApp.
- **Datos técnicos de navegación:** el proveedor de alojamiento registra datos como la dirección IP por motivos de seguridad. Nosotros no utilizamos herramientas de analítica ni de publicidad.

No pidas ni nos envíes datos especialmente protegidos (salud, ideología, etc.): no los necesitamos para atender tu consulta.

## 3. Para qué usamos tus datos

- Responder a tus consultas y solicitudes de cita o presupuesto.
- Contactar contigo por teléfono, correo electrónico o WhatsApp en relación con la consulta que nos has hecho.

No elaboramos perfiles ni tomamos decisiones automatizadas con tus datos, y no te enviaremos comunicaciones comerciales sin tu consentimiento expreso.

## 4. Base legal

- **Tu consentimiento** (art. 6.1.a RGPD), que das al marcar la casilla del formulario o al contactarnos por iniciativa propia. Puedes retirarlo en cualquier momento.
- **La aplicación de medidas precontractuales a petición tuya** (art. 6.1.b RGPD), cuando nos pides una cita o un presupuesto.

Los campos marcados con asterisco son necesarios para poder atenderte; si no los rellenas, no podremos responder a tu consulta.

## 5. Cuánto tiempo conservamos tus datos

Conservamos tus datos mientras sean necesarios para atender tu consulta. Si después llegas a ser cliente del taller, los conservaremos durante la relación y los plazos que exija la ley (por ejemplo, fiscales). Una vez que no sean necesarios, los bloquearemos durante los plazos de prescripción de posibles responsabilidades y después los suprimiremos.

## 6. A quién comunicamos tus datos

No cedemos tus datos a terceros, salvo obligación legal. Para que la web funcione utilizamos los siguientes proveedores, que pueden acceder a tus datos solo para prestarnos su servicio:

<table>
  <thead>
    <tr><th>Proveedor</th><th>Para qué</th><th>Más información</th></tr>
  </thead>
  <tbody>
  {%- for p in site.data.legal.proveedores %}
    <tr><td>{{ p.nombre }}</td><td>{{ p.servicio }}</td><td><a href="{{ p.politica }}" target="_blank" rel="noopener">Política de privacidad</a></td></tr>
  {%- endfor %}
  </tbody>
</table>

## 7. Transferencias internacionales

Algunos de estos proveedores (GitHub, Google y FormSubmit) pueden tratar datos fuera del Espacio Económico Europeo, en particular en Estados Unidos. En esos casos, las transferencias se amparan en el Marco de Privacidad de Datos UE-EE. UU. cuando el proveedor está adherido a él, o en las cláusulas contractuales tipo aprobadas por la Comisión Europea.

## 8. Tus derechos

Puedes ejercer en cualquier momento tus derechos de **acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad**, así como **retirar tu consentimiento**, escribiendo a [{{ e.email }}](mailto:{{ e.email }}) o por correo postal a {{ e.domicilio }}, indicando qué derecho quieres ejercer. Si no podemos verificar tu identidad, te pediremos que la acredites.

Si consideras que no hemos tratado tus datos correctamente, puedes presentar una reclamación ante la **Agencia Española de Protección de Datos** ([www.aepd.es](https://www.aepd.es)), C/ Jorge Juan, 6, 28001 Madrid.

## 9. Menores de edad

Esta web no está dirigida a menores de 14 años. Si eres menor de 14 años, no nos envíes tus datos sin el consentimiento de tus padres o tutores.

## 10. Exactitud de los datos

Te comprometes a que los datos que nos facilites sean veraces y estén actualizados. Si nos facilitas datos de otra persona, debes haberla informado previamente y contar con su consentimiento.

## 11. Seguridad

Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos frente a pérdida, uso indebido o acceso no autorizado.

## 12. Cookies

El uso de cookies se explica en la [política de cookies]({{ site.data.legal.paginas.cookies | relative_url }}).

## 13. Cambios en esta política

Podemos actualizar esta política para adaptarla a cambios legales o en nuestros servicios. Publicaremos siempre la versión vigente en esta página, con su fecha de actualización.

</div>
