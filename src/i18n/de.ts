/** Textos visibles en alemán. Mismas claves que es.ts. */
import type { Dictionary } from './types.ts';

export const de: Dictionary = {
  meta: {
    title: 'Talleres EMAR El Campello · Kfz-Werkstatt seit 1982',
    description:
      'Familiengeführte Kfz-Werkstatt in El Campello (Alicante) seit 1982. Mechanik, Elektrik, Klimaanlage, Reifen und Pre-ITV. Termin online anfragen.',
  },
  nav: {
    skip: 'Zum Inhalt springen',
    menu: 'Menü',
    services: 'Leistungen',
    process: 'So arbeiten wir',
    about: 'Über uns',
    faq: 'Fragen',
    contact: 'Kontakt',
    book: 'Termin anfragen',
    call: 'Anrufen',
    language: 'Sprache',
  },
  hero: {
    eyebrow: 'Kfz-Werkstatt in El Campello seit 1982',
    title: 'Ihr Auto in vertrauensvollen Händen',
    subtitle:
      'Mechanik, Elektrik, Klimaanlage, Reifen und Pre-ITV für alle Marken. Fragen Sie online einen Termin an – wir bestätigen ihn telefonisch.',
    primary: 'Termin anfragen',
    secondary: 'Kostenvoranschlag',
  },
  services: {
    title: 'Unsere Leistungen',
    subtitle: 'Alles, was Ihr Auto braucht, in einer Werkstatt',
    book: 'Termin',
    items: {
      maintenance: {
        title: 'Schnellservice',
        desc: 'Ölwechsel, Filter und einfache Wartung. Schneller und effizienter Service für den Alltag.',
      },
      mechanics: {
        title: 'Allgemeine Mechanik',
        desc: 'Reparatur und Wartung von Motor, Getriebe, Bremsen, Zahnriemen, Kupplung und weiteren mechanischen Systemen.',
      },
      electrical: {
        title: 'Kfz-Elektrik',
        desc: 'Diagnose und Reparatur von elektrischen Systemen, Lichtmaschinen, Batterien und elektronischen Bauteilen.',
      },
      injection: {
        title: 'Einspritzung und Motor',
        desc: 'Spezialisten für Diesel- und Benzineinspritzung, Motorreparatur und Leistungsoptimierung.',
      },
      airCon: {
        title: 'Klimaanlage',
        desc: 'Wartung, Reparatur und Befüllung der Klimaanlage Ihres Fahrzeugs.',
      },
      preItv: {
        title: 'Pre-ITV (TÜV-Vorabprüfung)',
        desc: 'Komplette Prüfung vor der ITV, damit Ihr Fahrzeug ohne Probleme besteht. Auf Wunsch bringen wir Ihr Auto zur ITV.',
      },
      diagnosis: {
        title: 'Computerdiagnose',
        desc: 'Moderne Diagnose mit neuester Technik, um jeden Fehler zu finden.',
      },
      tyres: {
        title: 'Reifen',
        desc: 'Verkauf, Montage, Auswuchten und Reparatur von Reifen. Alle Marken und Größen.',
      },
      pickup: {
        title: 'Fahrzeugabholung',
        desc: 'Wir holen Ihr Auto zu Hause oder am Arbeitsplatz ab und bringen es zurück, je nach Verfügbarkeit.',
      },
    },
  },
  status: {
    open: 'Jetzt geöffnet',
    closed: 'Jetzt geschlossen',
    closesAt: 'Schließt um {time}',
    opensAt: 'Öffnet {day} um {time}',
    today: 'heute',
    tomorrow: 'morgen',
  },
  trust: {
    items: [
      { title: 'Seit 1982', desc: 'Über 40 Jahre Erfahrung mit Autos in El Campello.' },
      { title: 'Autorisierte AD-Parts-Werkstatt', desc: 'Qualitätsteile und der Rückhalt eines landesweiten Netzes.' },
      { title: 'Garantie auf jede Reparatur', desc: 'Mindestens 3 Monate oder 2.000 km, Teile und Arbeitszeit.' },
      { title: 'Kostenvoranschlag vorab', desc: 'Sie wissen vor Beginn, was gemacht wird und was es kostet.' },
    ],
  },
  specialties: {
    title: 'Fachbereiche',
    subtitle: 'Entdecken Sie unsere spezialisierten Kfz-Leistungen',
    items: {
      mechanics: {
        title: 'Allgemeine Mechanik',
        tagline: 'Umfassende Reparatur',
        intro: 'Kompletter Mechanik-Service für alle Fahrzeugtypen.',
        alt: 'Mechaniker repariert einen Motor',
        points: ['Motorreparatur', 'Bremssysteme', 'Getriebe und Kupplung', 'Fahrwerk und Lenkung'],
      },
      electrical: {
        title: 'Kfz-Elektrik',
        tagline: 'Computerdiagnose',
        intro: 'Spezialisten für Kfz-Elektrik mit moderner Diagnosetechnik.',
        alt: 'Mechaniker prüft Bauteile mit Werkzeug',
        points: ['Lichtmaschinen und Anlasser', 'Ladesysteme', 'Steuergeräte-Reparatur', 'Elektrische Installationen'],
      },
      injection: {
        title: 'Einspritzung',
        tagline: 'Erweiterte Diagnose',
        intro: 'Spezialisierter Service für Einspritzsysteme und Computerdiagnose.',
        alt: 'Einspritzdüsen eines Dieselmotors',
        points: ['Diesel- und Benzineinspritzung', 'Computerdiagnose', 'Reparatur von Einspritzdüsen', 'Motoroptimierung'],
      },
      airCon: {
        title: 'Klimaanlage',
        tagline: 'Kfz-Klimaanlage',
        intro: 'Kompletter Klimaanlagen-Service für Ihr Fahrzeug.',
        alt: 'Klimabedienteil eines Autos',
        points: ['Kältemittel-Befüllung', 'Kompressor-Reparatur', 'Reinigung und Desinfektion', 'Vorbeugende Wartung'],
      },
      tyres: {
        title: 'Reifen',
        tagline: 'Montage und Auswuchten',
        intro: 'Verkauf, Montage, Auswuchten und Reparatur von Reifen aller Marken und Größen.',
        alt: 'Neue Reifen',
        points: ['Alle Marken', 'Montage und Demontage', 'Computer-Auswuchten', 'Pannenreparatur'],
      },
      preItv: {
        title: 'Pre-ITV (TÜV-Vorabprüfung)',
        tagline: 'Komplette Prüfung',
        intro: 'Komplette Prüfung vor der ITV, damit Ihr Fahrzeug problemlos besteht.',
        alt: 'ITV-Prüfstation',
        points: ['Lichtprüfung', 'Bremssystem', 'Fahrwerk und Lenkung', 'Abgase'],
      },
    },
  },
  callout: {
    title: 'Möchten Sie lieber mit uns sprechen?',
    text: 'Rufen Sie uns an oder schreiben Sie per WhatsApp während der Öffnungszeiten – wir kümmern uns persönlich.',
    call: 'Werkstatt anrufen',
    whatsapp: 'Per WhatsApp schreiben',
  },
  adLogo: 'AD-Parts-Logo, Netz autorisierter Werkstätten',
  process: {
    title: 'So arbeiten wir',
    subtitle: 'Keine Überraschungen, von Anfang bis Ende',
    steps: [
      {
        title: 'Sie fragen einen Termin an',
        desc: 'Online, telefonisch oder per WhatsApp. Wir bestätigen Tag und Uhrzeit.',
      },
      {
        title: 'Diagnose und Kostenvoranschlag',
        desc: 'Wir prüfen das Fahrzeug und erklären Ihnen vor Beginn, was nötig ist und was es kostet.',
      },
      { title: 'Reparatur', desc: 'Wir machen nur, was Sie freigegeben haben, mit Qualitätsteilen.' },
      {
        title: 'Wir melden uns',
        desc: 'Wir rufen Sie an, wenn das Auto fertig ist, und erklären die durchgeführten Arbeiten.',
      },
    ],
  },
  about: {
    title: 'Über uns',
    subtitle: 'Ihre Werkstatt des Vertrauens seit 1982',
    paragraphs: [
      'Talleres EMAR El Campello wurde 1982 als Familienwerkstatt gegründet und kümmert sich seit über 40 Jahren um die Fahrzeuge in El Campello und Umgebung.',
      'Für uns stehen unsere Kunden an erster Stelle. Wir suchen immer das Beste für sie und ihre Fahrzeuge, in Qualität und Preis, mit persönlichem, ehrlichem und professionellem Service.',
      'Wir arbeiten mit den bekanntesten Marken und Original-Ersatzteilen, immer mit dem besten Preis-Leistungs-Verhältnis. Als autorisierte AD-Parts-Werkstatt garantieren wir Qualität und Professionalität bei jedem Auftrag.',
    ],
  },
  form: {
    title: 'Termin oder Kostenvoranschlag anfragen',
    subtitle:
      'Füllen Sie das Formular aus, wir antworten so schnell wie möglich während der Öffnungszeiten. In dringenden Fällen rufen Sie uns an.',
    kindLegend: 'Was benötigen Sie?',
    kinds: { appointment: 'Termin', quote: 'Kostenvoranschlag', enquiry: 'Frage' },
    sections: { contact: 'Ihre Daten', vehicle: 'Ihr Fahrzeug', request: 'Ihre Anfrage' },
    fields: {
      name: 'Vor- und Nachname',
      phone: 'Telefon',
      email: 'E-Mail',
      emailHint: 'Wenn Sie sie angeben, senden wir Ihnen eine Kopie Ihrer Anfrage.',
      plate: 'Kennzeichen',
      vehicle: 'Marke und Modell',
      vehiclePlaceholder: 'Z. B. Seat León 1.6 TDI 2018',
      mileage: 'Ungefährer Kilometerstand',
      services: 'Leistung',
      servicesHint: 'Mehrfachauswahl möglich.',
      date: 'Wunschtag',
      dateHint: 'Montag bis Freitag (freitags nur 8:00–15:00). Die Uhrzeit bestätigen wir telefonisch.',
      slot: 'Tageszeit',
      slots: { morning: 'Vormittag (8:30–13:30)', afternoon: 'Nachmittag (16:00–19:15)' },
      pickup: 'Bitte holen Sie mein Auto ab (je nach Verfügbarkeit)',
      message: 'Was können wir für Sie tun?',
      messagePlaceholder: 'Geräusche, Warnleuchten, seit wann…',
      optional: 'optional',
      honeypot: 'Dieses Feld nicht ausfüllen',
    },
    privacy: {
      pre: 'Ich habe die',
      link: 'Datenschutzerklärung',
      post: ' gelesen und akzeptiere sie.',
      basicInfo:
        'Verantwortlicher: TALLERES EMAR EL CAMPELLO, S.L.U. Zweck: Bearbeitung Ihrer Termin-, Kostenvoranschlags- oder sonstigen Anfrage. Rechtsgrundlage: Ihre Einwilligung und vorvertragliche Maßnahmen. Empfänger: Wir geben Ihre Daten nicht an Dritte weiter, außer bei gesetzlicher Verpflichtung; das Formular wird über Google oder ersatzweise über FormSubmit zugestellt. Rechte: Auskunft, Berichtigung, Löschung und weitere, erläutert in der Datenschutzerklärung.',
    },
    submit: 'Anfrage senden',
    sending: 'Wird gesendet…',
    successTitle: 'Anfrage gesendet!',
    successText:
      'Vielen Dank. Wir rufen Sie so bald wie möglich an, um sie zu bestätigen. Der Termin ist erst bestätigt, wenn wir mit Ihnen gesprochen haben.',
    another: 'Weitere Anfrage senden',
    failure: 'Das Formular konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns an:',
    errorSummary: 'Bitte prüfen Sie die markierten Felder:',
    errors: {
      required: 'Dieses Feld ist erforderlich.',
      email: 'Geben Sie eine gültige E-Mail-Adresse ein.',
      phone: 'Geben Sie eine gültige Telefonnummer ein (9 Ziffern oder mit Ländervorwahl).',
      plate: 'Geben Sie ein gültiges Kennzeichen ein.',
      mileage: 'Nur Zahlen eingeben.',
      date: 'Geben Sie ein gültiges Datum ein.',
      closedDay: 'An diesem Tag ist die Werkstatt geschlossen. Wählen Sie Montag bis Freitag.',
      closedSlot: 'Freitagnachmittags ist die Werkstatt geschlossen. Wählen Sie den Vormittag oder einen anderen Tag.',
      tooSoon: 'Wählen Sie einen Tag ab morgen.',
      tooFar: 'Wählen Sie einen Tag innerhalb der nächsten 90 Tage.',
      tooLong: 'Der Text ist zu lang.',
      privacy: 'Sie müssen die Datenschutzerklärung akzeptieren, um das Formular zu senden.',
    },
  },
  faq: {
    title: 'Häufige Fragen',
    items: [
      {
        q: 'Brauche ich einen Termin?',
        a: 'Wir empfehlen es, damit Sie nicht warten müssen. Nutzen Sie das Formular, rufen Sie an oder schreiben Sie per WhatsApp – wir bestätigen Tag und Uhrzeit.',
      },
      {
        q: 'Verliere ich die Herstellergarantie, wenn ich mein Auto hier warten lasse?',
        a: 'Nein. Nach europäischem Recht können Sie Ihr Auto in einer freien Werkstatt warten lassen, ohne die Garantie zu verlieren, sofern die Herstellervorgaben eingehalten und gleichwertige Teile verwendet werden.',
      },
      {
        q: 'Erhalte ich vor der Reparatur einen Kostenvoranschlag?',
        a: 'Ja. Vor Beginn erklären wir Ihnen, was das Fahrzeug braucht und was es kostet. Sie können auch auf dieser Website einen Kostenvoranschlag anfragen.',
      },
      {
        q: 'Welche Garantie haben die Reparaturen?',
        a: 'Jede Reparatur hat mindestens die gesetzliche Garantie: 3 Monate oder 2.000 km, einschließlich Material und Arbeitszeit, oder die Garantie der Teile, wenn sie länger ist.',
      },
      {
        q: 'Machen Sie die Pre-ITV und bringen Sie das Auto zur ITV?',
        a: 'Ja. Wir prüfen das Fahrzeug vor der Inspektion und bringen es auf Wunsch zur ITV.',
      },
      {
        q: 'Holen Sie das Auto zu Hause ab?',
        a: 'Ja, wir holen das Fahrzeug zu Hause oder am Arbeitsplatz ab und bringen es zurück, je nach Verfügbarkeit. Geben Sie es bei der Terminanfrage an.',
      },
    ],
  },
  contact: {
    title: 'Kontakt und Anfahrt',
    subtitle: 'Calle San Ramón, 32 · El Campello (Alicante)',
    address: 'Adresse',
    hours: 'Öffnungszeiten',
    hoursText: 'Montag bis Donnerstag: 8:30–13:30 und 16:00–19:15 · Freitag: 8:00–15:00',
    phone: 'Telefon',
    whatsapp: 'WhatsApp',
    email: 'E-Mail',
    mapTitle: 'Karte von Talleres EMAR El Campello in Google Maps',
    mapBlocked: 'Die Google-Maps-Karte ist deaktiviert, weil Sie deren Cookies nicht akzeptiert haben.',
    mapLoad: 'Cookies akzeptieren und Karte anzeigen',
    mapOpen: 'In Google Maps öffnen',
  },
  legal: {
    notice: 'Impressum',
    privacy: 'Datenschutzerklärung',
    cookies: 'Cookie-Richtlinie',
    cookieSettings: 'Cookie-Einstellungen',
    rights: 'Alle Rechte vorbehalten.',
    bindingVersion: 'Die Rechtstexte sind auf Spanisch veröffentlicht; die spanische Fassung ist rechtlich verbindlich.',
  },
  cookieBanner: {
    label: 'Cookie-Hinweis',
    text: 'Wir verwenden eigene, für den Betrieb der Website notwendige Cookies und, nur wenn Sie zustimmen, Google-Cookies, um die Karte der Werkstatt anzuzeigen.',
    accept: 'Cookies akzeptieren',
    reject: 'Ablehnen',
  },
  languageSuggestion: {
    text: 'Diese Website ist auch auf Deutsch verfügbar.',
    yes: 'Auf Deutsch ansehen',
    no: 'Auf Spanisch bleiben',
  },
  floating: { whatsapp: 'Schreiben Sie uns per WhatsApp', call: 'Rufen Sie uns an' },
  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Die gesuchte Seite existiert nicht oder wurde verschoben.',
    back: 'Zur Startseite',
  },
  redirect: { text: 'Diese Seite wurde verschoben. Falls Sie nicht automatisch weitergeleitet werden, klicken Sie hier:' },
};
