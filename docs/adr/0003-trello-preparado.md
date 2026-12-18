# 0003. Dejar preparada la integración con Trello mediante notificadores

- Estado: Aceptado
- Fecha: 2026-12-18

## Contexto

El taller quiere, más adelante, que cada solicitud aparezca como tarjeta en un
tablero de Trello para organizar el trabajo. Todavía no hay tablero ni claves.

## Decisión

El Apps Script entrega cada solicitud a una lista de **notificadores**
(`apps-script/Notifiers.gs`) con la misma forma `{ name, enabled, required, send }`:

| Notificador | Qué hace | Obligatorio | Se activa |
|---|---|---|---|
| `email` | Correo al taller | Sí | Siempre |
| `ack` | Acuse al cliente en su idioma | No | Si deja correo y `SEND_ACK` ≠ `false` |
| `trello` | Tarjeta en Trello (API REST `POST /1/cards`) | No | Si existen `TRELLO_KEY`, `TRELLO_TOKEN` y una lista |

- La tarjeta lleva como título el mismo asunto del correo («Cita · Ana García ·
  1234ABC · 21/12/2026»), los datos en la descripción, la fecha pedida como
  vencimiento y se coloca arriba de la lista.
- Se puede usar una lista por tipo (`TRELLO_LIST_ID_APPOINTMENT`, `…_QUOTE`,
  `…_ENQUIRY`) o una común (`TRELLO_LIST_ID`), y etiquetas (`TRELLO_LABEL_IDS`).
- Si Trello falla, el correo sale igual y el error queda en el registro del script.
- Las claves viven solo en las propiedades del script, nunca en el repositorio.

## Consecuencias

- Activar Trello = crear tablero y claves y añadir las propiedades (pasos en
  `apps-script/README.md`). No hay que tocar código ni la web.
- **Antes de activarlo** hay que añadir Atlassian (Trello) a `DATA_PROCESSORS` en
  `src/config/business.ts` para que aparezca en la política de privacidad.
- Otros destinos (Google Sheets, WhatsApp Business, un CRM) se añaden igual: un
  notificador nuevo y su test.
