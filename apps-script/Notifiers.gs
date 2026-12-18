/**
 * Notificadores: cada uno entrega la solicitud en un sitio. Todos tienen la
 * misma forma { name, enabled, required, send(submission) }, así que añadir
 * otro destino (Trello, una hoja de cálculo…) no cambia el resto del código.
 * Ver docs/adr/0003-trello-preparado.md.
 */

/** Correo al taller. Obligatorio: si falla, el envío falla. */
function createEmailNotifier_(mailApp, config) {
  return {
    name: 'email',
    enabled: true,
    required: true,
    send: function (s) {
      const message = {
        to: config.notifyEmail,
        subject: 'Web · ' + buildSubject_(s),
        body: buildEmailText_(s),
        htmlBody: buildEmailHtml_(s),
        name: 'Web Talleres EMAR',
      };
      if (s.email) message.replyTo = s.email;
      mailApp.sendEmail(message);
    },
  };
}

/** Copia al cliente en su idioma, si dejó su correo. */
function createAckNotifier_(mailApp, config) {
  return {
    name: 'ack',
    enabled: config.sendAcknowledgement,
    required: false,
    send: function (s) {
      if (!s.email) return;
      const ack = buildAck_(s);
      mailApp.sendEmail({
        to: s.email,
        subject: ack.subject,
        body: ack.body,
        replyTo: config.notifyEmail,
        name: 'Talleres EMAR El Campello',
      });
    },
  };
}

/**
 * Tarjeta en Trello. Se activa sola cuando existen TRELLO_KEY, TRELLO_TOKEN y
 * una lista (TRELLO_LIST_ID o la del tipo de solicitud) en las propiedades.
 */
function createTrelloNotifier_(urlFetchApp, config, now) {
  const trello = config.trello;
  const listFor = (kind) => trello.listIds[kind] || trello.defaultListId;
  return {
    name: 'trello',
    enabled: Boolean(trello.key && trello.token && (trello.defaultListId || trello.listIds.appointment)),
    required: false,
    send: function (s) {
      const listId = listFor(s.kind);
      if (!listId) return;
      const card = buildTrelloCard_(s, now());
      const payload = { idList: listId, name: card.name, desc: card.desc, pos: 'top' };
      if (card.due) payload.due = card.due;
      if (trello.labelIds) payload.idLabels = trello.labelIds;
      const response = urlFetchApp.fetch(
        'https://api.trello.com/1/cards?key=' +
          encodeURIComponent(trello.key) +
          '&token=' +
          encodeURIComponent(trello.token),
        { method: 'post', contentType: 'application/json', payload: JSON.stringify(payload), muteHttpExceptions: true },
      );
      const code = response.getResponseCode();
      if (code < 200 || code >= 300) throw new Error('Trello respondió ' + code + ': ' + response.getContentText());
    },
  };
}

/**
 * Ejecuta los notificadores activos. Si falla uno obligatorio, lanza error;
 * si falla uno opcional, lo registra y sigue.
 * @return {string[]} nombres de los notificadores que han funcionado
 */
function notifyAll_(notifiers, submission, logger) {
  const delivered = [];
  notifiers
    .filter((n) => n.enabled)
    .forEach((n) => {
      try {
        n.send(submission);
        delivered.push(n.name);
      } catch (error) {
        if (n.required) throw error;
        logger.log('Fallo en el notificador ' + n.name + ': ' + error);
      }
    });
  return delivered;
}
