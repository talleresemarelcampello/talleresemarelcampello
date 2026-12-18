# 0002. Formularios de entrada con Google Apps Script y FormSubmit de respaldo

- Estado: Aceptado
- Fecha: 2026-12-18

## Contexto

El taller necesita recibir por correo (talleresemarelcampello@gmail.com) solicitudes
de **cita**, **presupuesto** y **consultas** con los datos que hacen falta para
atenderlas (matrícula, modelo, servicio, día y franja preferidos, recogida del
vehículo…). GitHub Pages no ejecuta código de servidor. En el futuro las
solicitudes también deben llegar a Trello (ADR 0003).

La web anterior usaba FormSubmit con un formulario HTML sencillo.

## Decisión

1. **Un formulario con tres tipos** (`appointment`, `quote`, `enquiry`). Los campos
   visibles y obligatorios de cada tipo están en `src/lib/forms/fields.ts`.
2. **Validación en el navegador** (`src/lib/forms/validation.ts`, funciones puras):
   teléfono, correo, matrícula, día laborable entre mañana y 90 días, longitudes.
   Errores accesibles: resumen con enlaces, `aria-invalid` y mensaje por campo.
3. **Backend principal: Google Apps Script** (`apps-script/`), desplegado como
   aplicación web desde la cuenta de Google del taller. Vuelve a validar, aplica
   antispam (campo trampa, tiempo mínimo, límite por teléfono y hora), envía el
   correo al taller con «responder a» el cliente, un acuse al cliente en su idioma
   y, cuando se active, la tarjeta de Trello. El navegador envía JSON como
   `text/plain` para evitar la petición previa CORS, que Apps Script no admite.
4. **Respaldo: FormSubmit**. Mientras `FORMS.appsScriptUrl` (en `src/config/site.ts`)
   esté vacío, el formulario envía a FormSubmit por AJAX. Sin JavaScript, el
   formulario se envía como HTML normal a FormSubmit.
5. El envío está detrás de una interfaz `Transport` (`src/lib/forms/transport.ts`):
   cambiar de proveedor no toca ni la validación ni la interfaz.

Las reglas están duplicadas en `apps-script/Config.gs` (el servidor no puede
fiarse del navegador); `tests/apps-script/consistency.test.ts` comprueba que coinciden.

## Alternativas consideradas

- **Solo FormSubmit**: sin acuse en el idioma del cliente, sin control del formato
  del correo y sin forma de enviar a Trello.
- **Formspree, Basin, Web3Forms**: de pago a partir de cierto volumen o con datos en
  otro proveedor más; tampoco permiten lógica propia (Trello).
- **Funciones serverless (Cloudflare Workers, Netlify)**: más potentes, pero otra
  cuenta, otro despliegue y otro proveedor que añadir a la política de privacidad.
  Se puede migrar si Apps Script se queda corto: solo cambia el `Transport`.
- **Google Forms incrustado**: aspecto ajeno a la web, cookies de Google y sin validación propia.

## Consecuencias

- Gratis: Apps Script permite unos 100 correos al día en cuentas personales de Gmail
  (cada solicitud usa uno o dos).
- El script se despliega a mano (`apps-script/README.md`). Al cambiarlo hay que subir
  `VERSION` (la CI lo exige) y desplegar una **nueva versión** para mantener la URL.
- Hasta que se configure la URL, la web sigue funcionando con FormSubmit.
- Google y FormSubmit figuran como proveedores en la política de privacidad.
