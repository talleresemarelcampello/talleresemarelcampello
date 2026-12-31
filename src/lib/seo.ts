/** Datos estructurados schema.org (Google los usa para la ficha del negocio y las preguntas frecuentes). */
import { BUSINESS } from '../config/business.ts';
import { SITE_URL } from '../config/site.ts';
import { HTML_LANG, homePath, type Dictionary, type Locale } from '../i18n/index.ts';

const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function autoRepairJsonLd(locale: Locale, t: Dictionary): Record<string, unknown> {
  const url = new URL(homePath(locale), SITE_URL).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutoRepair',
        '@id': `${SITE_URL}/#taller`,
        name: BUSINESS.tradeName,
        legalName: BUSINESS.legalName,
        url,
        image: `${SITE_URL}/og-image.jpg`,
        description: t.meta.description,
        telephone: BUSINESS.phone.e164,
        email: BUSINESS.email,
        foundingDate: String(BUSINESS.foundedYear),
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.address.street,
          postalCode: BUSINESS.address.postalCode,
          addressLocality: BUSINESS.address.city,
          addressRegion: BUSINESS.address.province,
          addressCountry: BUSINESS.address.country,
        },
        openingHoursSpecification: BUSINESS.openingHours.flatMap(({ days, ranges }) =>
          ranges.map((range) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: days.map((day) => DAY_NAMES[day - 1]),
            opens: range.opens,
            closes: range.closes,
          })),
        ),
        areaServed: 'El Campello',
      },
      {
        '@type': 'FAQPage',
        inLanguage: HTML_LANG[locale],
        mainEntity: t.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}
