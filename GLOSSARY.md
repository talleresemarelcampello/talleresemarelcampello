# Glosario

Términos que aparecen en el código, en los textos de la web y al hablar con el taller.
El código usa identificadores en inglés; esta tabla da la equivalencia.

| Término (castellano) | En el código | Significado |
|---|---|---|
| **Solicitud** | `Submission` | Lo que envía un cliente con el formulario. No es una cita confirmada: el taller llama para confirmarla. |
| **Cita** (pedir cita) | `appointment` | Solicitud para llevar el coche un día concreto. Pide matrícula, vehículo, servicios, día y franja. |
| **Presupuesto** | `quote` | Solicitud de precio de una reparación. Pide vehículo, servicios y descripción; los km son opcionales. |
| **Consulta** | `enquiry` | Pregunta general. Solo nombre, teléfono y mensaje. |
| **Tipo de solicitud** | `FormKind` | Cita, presupuesto o consulta. |
| **Franja** | `slot` (`morning`, `afternoon`) | Mañana (8:30–13:30) o tarde (16:00–19:15). Los viernes solo hay mañana, hasta las 15:00. |
| **Día preferido** | `date` | Día que pide el cliente, de lunes a viernes, desde mañana hasta 90 días. Formato `AAAA-MM-DD`. |
| **Recogida del vehículo** | `pickup` | El taller recoge y devuelve el coche en casa o el trabajo, según disponibilidad. |
| **Matrícula** | `plate` | Se guarda en mayúsculas y sin espacios ni guiones (`1234ABC`). |
| **Pre-ITV** | `preItv` | Revisión antes de la Inspección Técnica de Vehículos (ITV). El taller también puede llevar el coche a la ITV. |
| **ITV** | — | Inspección Técnica de Vehículos, obligatoria y periódica en España. |
| **Servicio rápido** | `maintenance` | Cambio de aceite, filtros y mantenimiento básico. |
| **Climatización** | `airCon` | Aire acondicionado del coche. |
| **AD Parts** | — | Red de distribución de recambios de la que el taller es taller autorizado. |
| **Acuse (de recibo)** | `ack` | Correo automático al cliente confirmando que se recibió su solicitud. |
| **Notificador** | notifier | Pieza del Apps Script que entrega una solicitud en un sitio: correo, acuse, Trello. |
| **Transporte** | `Transport` | Cómo envía el navegador la solicitud: Apps Script (principal) o FormSubmit (respaldo). |
| **Campo trampa** | honeypot (`_honey`, `website`) | Campo oculto que las personas no rellenan y los robots sí (antispam). |
| **Consentimiento de cookies** | `cookieConsent` | Elección del visitante (`accepted` / `rejected`). Hasta aceptar, el mapa de Google no se carga. |
| **Encargado del tratamiento** | `DATA_PROCESSORS` | Proveedor que recibe datos personales a través de la web (GitHub, Google, FormSubmit, WhatsApp). |
| **Aviso legal / política de privacidad / política de cookies** | `LEGAL_PATHS` | Textos legales obligatorios (LSSI, RGPD). Solo en castellano, que es la versión vinculante. |
| **Valenciano** | `ca` | Idioma de la web en `/ca/` (`lang="ca-ES-valencia"`). |
| **ADR** | — | *Architecture Decision Record*: documento que explica una decisión técnica (`docs/adr/`). |
