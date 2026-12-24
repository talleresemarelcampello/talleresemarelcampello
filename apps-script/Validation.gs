/**
 * Validación en el servidor. El navegador ya valida (src/lib/forms), pero el
 * servidor no puede fiarse: aquí se repiten las reglas esenciales.
 */

function text_(value) {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * @param {Object} data  JSON recibido del navegador.
 * @param {string} today Fecha AAAA-MM-DD de hoy en Madrid.
 * @return {{ok: boolean, errors: Object, submission: Object}}
 */
function validateSubmission_(data, today) {
  const kind = FORM_RULES.kinds.indexOf(data.kind) >= 0 ? data.kind : '';
  const services = Array.isArray(data.services)
    ? data.services.filter((s) => FORM_RULES.services.indexOf(s) >= 0)
    : [];
  const submission = {
    kind: kind,
    lang: FORM_RULES.langs.indexOf(data.lang) >= 0 ? data.lang : 'es',
    name: text_(data.name),
    phone: text_(data.phone).replace(/[\s.\-()]/g, ''),
    email: text_(data.email).toLowerCase(),
    plate: text_(data.plate).toUpperCase().replace(/[\s-]/g, ''),
    vehicle: text_(data.vehicle),
    mileage: text_(data.mileage),
    services: services,
    date: text_(data.date),
    slot: FORM_RULES.slots.indexOf(data.slot) >= 0 ? data.slot : '',
    pickup: data.pickup === true,
    message: text_(data.message),
    privacy: data.privacy === true,
  };
  const errors = {};
  if (!kind) {
    errors.kind = 'required';
    return { ok: false, errors: errors, submission: submission };
  }

  FORM_RULES.required[kind].forEach((field) => {
    const value = submission[field];
    const empty = field === 'services' ? value.length === 0 : field === 'privacy' ? !value : value === '';
    if (empty) errors[field] = 'required';
  });
  Object.keys(FORM_RULES.maxLength).forEach((field) => {
    if (!errors[field] && submission[field].length > FORM_RULES.maxLength[field]) errors[field] = 'tooLong';
  });
  if (!errors.phone && submission.phone && !/^\+?\d{9,15}$/.test(submission.phone)) errors.phone = 'phone';
  if (submission.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(submission.email)) errors.email = 'email';
  if (!errors.plate && submission.plate && !/^[A-Z0-9]{4,10}$/.test(submission.plate)) errors.plate = 'plate';
  if (!errors.date && submission.date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(submission.date) || isNaN(Date.parse(submission.date + 'T00:00:00Z'))) {
      errors.date = 'date';
    } else if (submission.date <= today) {
      errors.date = 'tooSoon';
    } else {
      const weekday = new Date(submission.date + 'T00:00:00Z').getUTCDay();
      if ((FORM_RULES.closedSlots[weekday] || []).indexOf(submission.slot) >= 0) errors.slot = 'closedSlot';
    }
  }
  return { ok: Object.keys(errors).length === 0, errors: errors, submission: submission };
}
