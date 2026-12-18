# Backend de formularios (Google Apps Script)

Recibe las solicitudes del formulario de la web, manda el correo al taller, el acuse
al cliente y, cuando se active, la tarjeta de Trello. Decisión: [ADR 0002](../docs/adr/0002-formularios-con-apps-script.md)
y [ADR 0003](../docs/adr/0003-trello-preparado.md).

| Fichero | Qué contiene |
|---|---|
| `Config.gs` | `VERSION`, reglas del formulario (iguales a `src/lib/forms/fields.ts`) y lectura de propiedades |
| `Validation.gs` | Validación en el servidor |
| `Format.gs` | Asunto, correo al taller, acuse al cliente (5 idiomas) y tarjeta de Trello |
| `Notifiers.gs` | Notificadores: correo, acuse y Trello |
| `Main.gs` | `doPost`, `doGet` y `sendTestSubmission` (prueba manual) |
| `appsscript.json` | Manifiesto: zona horaria, permisos y aplicación web |

## Desplegarlo (una vez)

1. Entra en <https://script.google.com> con la cuenta **talleresemarelcampello@gmail.com**
   y crea un proyecto llamado «Web Talleres EMAR».
2. Crea un fichero por cada `.gs` de esta carpeta con el mismo nombre y pega su contenido.
   En «Configuración del proyecto» marca «Mostrar el archivo de manifiesto
   appsscript.json» y pega también ese fichero.
3. (Opcional) En «Configuración del proyecto › Propiedades del script» añade:
   - `NOTIFY_EMAIL`: correo que recibe las solicitudes (por defecto, el del taller).
   - `SEND_ACK`: `false` para no mandar acuse al cliente.
4. En el editor, elige la función `sendTestSubmission` y pulsa «Ejecutar». La primera
   vez Google pide permisos (enviar correo y conectar con servicios externos).
   Debe llegar un correo «Web · Cita · PRUEBA desde el editor…».
5. «Implementar › Nueva implementación › Aplicación web», con «Ejecutar como: yo» y
   «Quién tiene acceso: cualquier usuario». Copia la URL que termina en `/exec`.
6. Pega esa URL en `src/config/site.ts › FORMS.appsScriptUrl` y abre un PR.
   Desde ese momento la web deja de usar FormSubmit.
7. Comprueba que `URL/exec` abierta en el navegador devuelve `{"ok":true,"version":"…"}`.

## Cambiar el script

1. Cambia los `.gs` en el repositorio, añade o ajusta tests (`tests/apps-script/`) y
   sube `VERSION` en `Config.gs` (la CI falla si no).
2. Tras fusionar, pega los ficheros cambiados en el editor y usa
   «Implementar › Gestionar implementaciones › Editar › Versión: nueva». Así la URL no cambia.

## Activar Trello

1. Crea el tablero (por ejemplo, listas «Citas», «Presupuestos», «Consultas»).
2. Antes de activarlo, añade Atlassian (Trello) a `DATA_PROCESSORS` en
   `src/config/business.ts` (política de privacidad) y publícalo.
3. Crea una clave y un token de la API de Trello desde <https://trello.com/power-ups/admin>
   (Power-Up propio › API key › Token).
4. Obtén el id de cada lista: abre el tablero con `.json` al final de la URL y busca
   `"lists"`, o usa `https://api.trello.com/1/boards/<id-del-tablero>/lists?key=…&token=…`.
5. Añade en las propiedades del script:
   - `TRELLO_KEY`, `TRELLO_TOKEN`
   - `TRELLO_LIST_ID` (lista común) y/o `TRELLO_LIST_ID_APPOINTMENT`,
     `TRELLO_LIST_ID_QUOTE`, `TRELLO_LIST_ID_ENQUIRY`
   - `TRELLO_LABEL_IDS` (opcional, ids separados por comas)
6. Ejecuta `sendTestSubmission`: debe aparecer una tarjeta. No hace falta redesplegar:
   las propiedades se leen en cada solicitud.

Si Trello falla, el correo sale igual; el error se ve en «Ejecuciones» del editor.
