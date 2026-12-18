/** Textos visibles en inglés. Mismas claves que es.ts. */
import type { Dictionary } from './types.ts';

export const en: Dictionary = {
  meta: {
    title: 'Talleres EMAR El Campello · Car repair garage since 1982',
    description:
      'Family-run car repair garage in El Campello (Alicante) since 1982. Mechanics, electrics, air conditioning, tyres and pre-MOT. Book online.',
  },
  nav: {
    skip: 'Skip to content',
    menu: 'Menu',
    services: 'Services',
    process: 'How we work',
    about: 'About us',
    faq: 'FAQ',
    contact: 'Contact',
    book: 'Book now',
    call: 'Call',
    language: 'Language',
  },
  hero: {
    eyebrow: 'Car repair garage in El Campello since 1982',
    title: 'Your car in trusted hands',
    subtitle:
      'Mechanics, electrics, air conditioning, tyres and pre-MOT checks for every make. Book online and we will confirm by phone.',
    primary: 'Book an appointment',
    secondary: 'Request a quote',
    highlights: [
      'Over 40 years of experience',
      'Authorised AD Parts garage',
      'Quote before any repair',
      'Vehicle pick-up subject to availability',
    ],
  },
  services: {
    title: 'Our services',
    subtitle: 'Everything your car needs, in one garage',
    book: 'Book',
    items: {
      maintenance: {
        title: 'Quick service',
        desc: 'Oil changes, filters and basic maintenance. Fast and efficient service for your daily needs.',
      },
      mechanics: {
        title: 'General mechanics',
        desc: 'Repair and maintenance of engine, transmission, brakes, timing belt, clutch and other mechanical systems.',
      },
      electrical: {
        title: 'Auto electrics',
        desc: 'Diagnosis and repair of electrical systems, alternators, batteries and electronic components.',
      },
      injection: {
        title: 'Injection and engine',
        desc: 'Specialists in diesel and petrol injection systems, engine repair and performance optimisation.',
      },
      airCon: {
        title: 'Air conditioning',
        desc: 'Maintenance, repair and recharge of your vehicle’s air conditioning.',
      },
      preItv: {
        title: 'Pre-ITV (MOT) check',
        desc: 'Full check before the ITV inspection so your vehicle passes without problems. We can also take your car to the ITV for you.',
      },
      diagnosis: {
        title: 'Computer diagnostics',
        desc: 'Advanced diagnostics with state-of-the-art equipment to find any fault.',
      },
      tyres: {
        title: 'Tyres',
        desc: 'Sale, fitting, balancing and repair of tyres. All brands and sizes.',
      },
      pickup: {
        title: 'Vehicle pick-up',
        desc: 'We collect and return your car at your home or workplace, subject to availability.',
      },
    },
  },
  process: {
    title: 'How we work',
    subtitle: 'No surprises, from start to finish',
    steps: [
      { title: 'You book', desc: 'Online, by phone or on WhatsApp. We confirm the day and time.' },
      {
        title: 'Diagnosis and quote',
        desc: 'We check the vehicle and explain what it needs and how much it costs before we start.',
      },
      { title: 'Repair', desc: 'We only do what you have approved, with quality parts.' },
      { title: 'We let you know', desc: 'We call you when the car is ready and explain the work done.' },
    ],
  },
  about: {
    title: 'About us',
    subtitle: 'Your trusted garage since 1982',
    paragraphs: [
      'Talleres EMAR El Campello opened in 1982 as a family garage and has been looking after vehicles in El Campello and the surrounding area for more than 40 years.',
      'Our customers come first. We always look for the best for them and their vehicles, in quality and in price, with a personal, honest and professional service.',
      'We work with the best-known brands and quality parts. As an authorised AD Parts garage, we guarantee quality and professionalism in every job.',
    ],
    facts: [
      { value: '1982', label: 'Year founded' },
      { value: '40+', label: 'Years of experience' },
      { value: '3 months', label: 'Minimum guarantee on every repair (or 2,000 km)' },
    ],
  },
  form: {
    title: 'Book an appointment or request a quote',
    subtitle: 'Fill in the form and we will reply as soon as possible during opening hours. If it is urgent, call us.',
    kindLegend: 'What do you need?',
    kinds: { appointment: 'Appointment', quote: 'Quote', enquiry: 'Question' },
    sections: { contact: 'Your details', vehicle: 'Your vehicle', request: 'Your request' },
    fields: {
      name: 'Full name',
      phone: 'Phone',
      email: 'Email',
      emailHint: 'If you give it, we will send you a copy of your request.',
      plate: 'Registration number',
      vehicle: 'Make and model',
      vehiclePlaceholder: 'E.g. Seat León 1.6 TDI 2018',
      mileage: 'Approximate mileage (km)',
      services: 'Service',
      servicesHint: 'You can choose more than one.',
      date: 'Preferred day',
      dateHint: 'Monday to Friday. We will confirm the time by phone.',
      slot: 'Time of day',
      slots: { morning: 'Morning (8:00–14:00)', afternoon: 'Afternoon (16:00–20:00)' },
      pickup: 'Please pick up my car (subject to availability)',
      message: 'Tell us what you need',
      messagePlaceholder: 'Noises, warning lights, since when…',
      optional: 'optional',
      honeypot: 'Do not fill in this field',
    },
    privacy: {
      pre: 'I have read and accept the',
      link: 'privacy policy',
      post: '.',
      basicInfo:
        'Controller: TALLERES EMAR EL CAMPELLO, S.L.U. Purpose: to handle your appointment, quote or question. Legal basis: your consent and pre-contractual steps. Recipients: we do not share your data with third parties unless required by law; the form is delivered through Google or, as a fallback, FormSubmit. Rights: access, rectification, erasure and the others explained in the privacy policy.',
    },
    submit: 'Send request',
    sending: 'Sending…',
    successTitle: 'Request sent!',
    successText:
      'Thank you. We will call you as soon as possible to confirm it. Your appointment is not confirmed until we have spoken to you.',
    another: 'Send another request',
    failure: 'We could not send the form. Please try again or call us on',
    errorSummary: 'Please check the highlighted fields:',
    errors: {
      required: 'This field is required.',
      email: 'Enter a valid email address.',
      phone: 'Enter a valid phone number (9 digits or with the international prefix).',
      plate: 'Enter a valid registration number.',
      mileage: 'Use numbers only.',
      date: 'Enter a valid date.',
      closedDay: 'The garage is closed that day. Choose Monday to Friday.',
      tooSoon: 'Choose a day from tomorrow onwards.',
      tooFar: 'Choose a day within the next 90 days.',
      tooLong: 'The text is too long.',
      privacy: 'You must accept the privacy policy to send the form.',
    },
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Do I need an appointment?',
        a: 'We recommend booking so we can see you without waiting. Use the form, call us or send a WhatsApp and we will confirm the day and time.',
      },
      {
        q: 'Do I lose the manufacturer’s warranty if I service my car here?',
        a: 'No. European rules allow servicing at an independent garage without losing the warranty, as long as the manufacturer’s instructions are followed and parts of equivalent quality are used.',
      },
      {
        q: 'Do you give a quote before repairing?',
        a: 'Yes. Before starting we explain what the vehicle needs and how much it costs. You can also request a quote on this website.',
      },
      {
        q: 'What guarantee do repairs have?',
        a: 'Every repair has at least the legal guarantee: 3 months or 2,000 km, including parts and labour, or the parts’ own guarantee if longer.',
      },
      {
        q: 'Do you do the pre-ITV check and take the car to the ITV?',
        a: 'Yes. We check the vehicle before the inspection and, if you prefer, we take it to the ITV for you.',
      },
      {
        q: 'Can you collect my car from home?',
        a: 'Yes, we collect and return the vehicle at your home or workplace, subject to availability. Tell us when you book.',
      },
    ],
  },
  contact: {
    title: 'Contact and directions',
    subtitle: 'Calle San Ramón, 32 · El Campello (Alicante)',
    address: 'Address',
    hours: 'Opening hours',
    hoursText: 'Monday to Friday: 8:00–14:00 and 16:00–20:00',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    email: 'Email',
    mapTitle: 'Map of Talleres EMAR El Campello on Google Maps',
    mapBlocked: 'The Google Maps map is disabled because you have not accepted its cookies.',
    mapLoad: 'Accept cookies and show the map',
    mapOpen: 'Open in Google Maps',
  },
  legal: {
    notice: 'Legal notice',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
    cookieSettings: 'Cookie settings',
    rights: 'All rights reserved.',
    bindingVersion: 'The legal texts are published in Spanish, which is the legally binding version.',
  },
  cookieBanner: {
    label: 'Cookie notice',
    text: 'We use our own cookies that the website needs to work and, only if you accept them, Google cookies to show the map of the garage.',
    accept: 'Accept cookies',
    reject: 'Reject',
  },
  languageSuggestion: {
    text: 'This website is also available in English.',
    yes: 'View in English',
    no: 'Stay in Spanish',
  },
  floating: { whatsapp: 'Message us on WhatsApp', call: 'Call us' },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has moved.',
    back: 'Back to home',
  },
  redirect: { text: 'This page has moved. If you are not redirected automatically, click here:' },
};
