/**
 * Punto de entrada de la aplicación web (Implementar › Aplicación web).
 * POST: recibe una solicitud del formulario. GET: devuelve la versión.
 */

function jsonResponse_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

function todayInMadrid_() {
  return Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyy-MM-dd');
}

function nowInMadrid_() {
  return Utilities.formatDate(new Date(), 'Europe/Madrid', 'dd/MM/yyyy HH:mm');
}

/** Límite de envíos por teléfono y hora (antispam). */
function isRateLimited_(cache, phone) {
  const key = 'rate:' + phone;
  const count = Number(cache.get(key) || '0');
  if (count >= FORM_RULES.maxPerPhonePerHour) return true;
  cache.put(key, String(count + 1), 3600);
  return false;
}

/**
 * Lógica del POST, separada de doPost para poder probarla con dobles.
 * @param {string} rawBody
 * @param {Object} deps { mailApp, urlFetchApp, props, cache, logger, today, now }
 */
function handleSubmission_(rawBody, deps) {
  let data;
  try {
    data = JSON.parse(rawBody || '{}');
  } catch (error) {
    return { ok: false, error: 'invalid_json' };
  }

  // Robots: campo trampa relleno o envío demasiado rápido. Se responde "ok"
  // para no darles pistas, pero no se entrega nada.
  if (data.website || Number(data.elapsedMs || 0) < FORM_RULES.minElapsedMs) {
    return { ok: true };
  }

  const result = validateSubmission_(data, deps.today());
  if (!result.ok) return { ok: false, error: 'invalid', errors: result.errors };

  if (isRateLimited_(deps.cache, result.submission.phone)) return { ok: false, error: 'rate_limited' };

  const config = readConfig_(deps.props);
  const notifiers = [
    createEmailNotifier_(deps.mailApp, config),
    createAckNotifier_(deps.mailApp, config),
    createTrelloNotifier_(deps.urlFetchApp, config, deps.now),
  ];
  try {
    const delivered = notifyAll_(notifiers, result.submission, deps.logger);
    return { ok: true, delivered: delivered };
  } catch (error) {
    deps.logger.log('Error al entregar la solicitud: ' + error);
    return { ok: false, error: 'delivery_failed' };
  }
}

function doPost(e) {
  const body = e && e.postData ? e.postData.contents : '';
  return jsonResponse_(
    handleSubmission_(body, {
      mailApp: MailApp,
      urlFetchApp: UrlFetchApp,
      props: PropertiesService.getScriptProperties(),
      cache: CacheService.getScriptCache(),
      logger: console,
      today: todayInMadrid_,
      now: nowInMadrid_,
    }),
  );
}

function doGet() {
  return jsonResponse_({ ok: true, version: VERSION });
}

/** Ejecútala a mano desde el editor para comprobar el correo (y Trello si está activo). */
function sendTestSubmission() {
  const result = handleSubmission_(
    JSON.stringify({
      kind: 'appointment',
      lang: 'es',
      name: 'PRUEBA desde el editor',
      phone: '600000000',
      email: '',
      plate: '0000TST',
      vehicle: 'Vehículo de prueba',
      services: ['maintenance'],
      date: '2099-01-05',
      slot: 'morning',
      message: 'Solicitud de prueba. Se puede borrar.',
      privacy: true,
      elapsedMs: 10000,
    }),
    {
      mailApp: MailApp,
      urlFetchApp: UrlFetchApp,
      props: PropertiesService.getScriptProperties(),
      cache: CacheService.getScriptCache(),
      logger: console,
      today: todayInMadrid_,
      now: nowInMadrid_,
    },
  );
  console.log(JSON.stringify(result));
}
