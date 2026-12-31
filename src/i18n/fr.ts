/** Textos visibles en francés. Mismas claves que es.ts. */
import type { Dictionary } from './types.ts';

export const fr: Dictionary = {
  meta: {
    title: 'Talleres EMAR El Campello · Garage automobile depuis 1982',
    description:
      'Garage automobile familial à El Campello (Alicante) depuis 1982. Mécanique, électricité, climatisation, pneus et pré-contrôle technique. Rendez-vous en ligne.',
  },
  nav: {
    skip: 'Aller au contenu',
    menu: 'Menu',
    services: 'Services',
    process: 'Notre méthode',
    about: 'Qui sommes-nous',
    faq: 'Questions',
    contact: 'Contact',
    book: 'Prendre rendez-vous',
    call: 'Appeler',
    language: 'Langue',
  },
  hero: {
    eyebrow: 'Garage automobile à El Campello depuis 1982',
    title: 'Votre voiture entre de bonnes mains',
    subtitle:
      'Mécanique, électricité, climatisation, pneus et pré-contrôle technique pour toutes les marques. Demandez un rendez-vous en ligne, nous le confirmons par téléphone.',
    primary: 'Prendre rendez-vous',
    secondary: 'Demander un devis',
  },
  services: {
    title: 'Nos services',
    subtitle: 'Tout ce dont votre voiture a besoin, dans un seul garage',
    book: 'Rendez-vous',
    items: {
      maintenance: {
        title: 'Service rapide',
        desc: 'Vidange, filtres et entretien de base. Un service rapide et efficace pour votre quotidien.',
      },
      mechanics: {
        title: 'Mécanique générale',
        desc: 'Réparation et entretien du moteur, de la transmission, des freins, de la distribution, de l’embrayage et des autres systèmes mécaniques.',
      },
      electrical: {
        title: 'Électricité automobile',
        desc: 'Diagnostic et réparation des systèmes électriques, alternateurs, batteries et composants électroniques.',
      },
      injection: {
        title: 'Injection et moteur',
        desc: 'Spécialistes de l’injection diesel et essence, de la réparation des moteurs et de l’optimisation des performances.',
      },
      airCon: {
        title: 'Climatisation',
        desc: 'Entretien, réparation et recharge de la climatisation de votre véhicule.',
      },
      preItv: {
        title: 'Pré-contrôle technique (ITV)',
        desc: 'Révision complète avant l’ITV pour que votre véhicule passe sans problème. Nous pouvons aussi l’y conduire pour vous.',
      },
      diagnosis: {
        title: 'Diagnostic électronique',
        desc: 'Diagnostic avancé avec des équipements de dernière génération pour détecter toute panne.',
      },
      tyres: {
        title: 'Pneus',
        desc: 'Vente, montage, équilibrage et réparation de pneus. Toutes marques et dimensions.',
      },
      pickup: {
        title: 'Prise en charge du véhicule',
        desc: 'Nous récupérons et vous rendons votre voiture à domicile ou sur votre lieu de travail, selon disponibilité.',
      },
    },
  },
  status: {
    open: 'Ouvert maintenant',
    closed: 'Fermé maintenant',
    closesAt: 'Ferme à {time}',
    opensAt: 'Ouvre {day} à {time}',
    today: 'aujourd’hui',
    tomorrow: 'demain',
  },
  trust: {
    items: [
      { title: 'Depuis 1982', desc: 'Plus de 40 ans au service des voitures d’El Campello.' },
      { title: 'Garage agréé AD Parts', desc: 'Des pièces de qualité et le soutien d’un réseau national.' },
      { title: 'Garantie sur chaque réparation', desc: 'Au minimum 3 mois ou 2 000 km, pièces et main-d’œuvre.' },
      { title: 'Devis avant réparation', desc: 'Vous savez ce qui sera fait et combien cela coûte avant de commencer.' },
    ],
  },
  specialties: {
    title: 'Spécialités',
    subtitle: 'Découvrez nos services automobiles spécialisés',
    items: {
      mechanics: {
        title: 'Mécanique générale',
        tagline: 'Réparation complète',
        intro: 'Service complet de mécanique générale pour tous types de véhicules.',
        alt: 'Mécanicien réparant un moteur',
        points: ['Réparation de moteurs', 'Systèmes de freinage', 'Transmission et embrayage', 'Suspension et direction'],
      },
      electrical: {
        title: 'Électricité automobile',
        tagline: 'Diagnostic électronique',
        intro: 'Spécialistes de l’électricité automobile avec des équipements de diagnostic avancés.',
        alt: 'Mécanicien vérifiant des composants avec un outil',
        points: ['Alternateurs et démarreurs', 'Systèmes de charge', 'Réparation de calculateurs', 'Installations électriques'],
      },
      injection: {
        title: 'Injection',
        tagline: 'Diagnostic avancé',
        intro: 'Service spécialisé en systèmes d’injection et diagnostic électronique.',
        alt: 'Injecteurs d’un moteur diesel',
        points: ['Injection diesel et essence', 'Diagnostic électronique', 'Réparation d’injecteurs', 'Optimisation du moteur'],
      },
      airCon: {
        title: 'Climatisation',
        tagline: 'Climatisation auto',
        intro: 'Service complet de climatisation pour votre véhicule.',
        alt: 'Commandes de climatisation d’une voiture',
        points: ['Recharge de gaz réfrigérant', 'Réparation de compresseurs', 'Nettoyage et désinfection', 'Entretien préventif'],
      },
      tyres: {
        title: 'Pneus',
        tagline: 'Montage et équilibrage',
        intro: 'Vente, montage, équilibrage et réparation de pneus de toutes marques et dimensions.',
        alt: 'Pneus neufs',
        points: ['Toutes marques', 'Montage et démontage', 'Équilibrage électronique', 'Réparation de crevaisons'],
      },
      preItv: {
        title: 'Pré-contrôle technique (ITV)',
        tagline: 'Révision complète',
        intro: 'Révision complète avant l’ITV pour que votre véhicule passe l’inspection sans problème.',
        alt: 'Station d’inspection ITV',
        points: ['Contrôle de l’éclairage', 'Système de freinage', 'Suspension et direction', 'Gaz d’échappement'],
      },
    },
  },
  callout: {
    title: 'Vous préférez nous parler ?',
    text: 'Appelez-nous ou écrivez-nous sur WhatsApp pendant les heures d’ouverture, nous vous répondrons personnellement.',
    call: 'Appeler le garage',
    whatsapp: 'Écrire sur WhatsApp',
  },
  adLogo: 'Logo AD Parts, réseau de garages agréés',
  process: {
    title: 'Notre méthode',
    subtitle: 'Sans surprises, du début à la fin',
    steps: [
      {
        title: 'Vous prenez rendez-vous',
        desc: 'En ligne, par téléphone ou par WhatsApp. Nous confirmons le jour et l’heure.',
      },
      {
        title: 'Diagnostic et devis',
        desc: 'Nous examinons le véhicule et vous expliquons ce dont il a besoin et combien cela coûte avant de commencer.',
      },
      { title: 'Réparation', desc: 'Nous ne faisons que ce que vous avez approuvé, avec des pièces de qualité.' },
      {
        title: 'Nous vous prévenons',
        desc: 'Nous vous appelons quand la voiture est prête et vous expliquons le travail effectué.',
      },
    ],
  },
  about: {
    title: 'Qui sommes-nous',
    subtitle: 'Votre garage de confiance depuis 1982',
    paragraphs: [
      'Talleres EMAR El Campello est né en 1982 comme garage familial et prend soin des véhicules d’El Campello et des environs depuis plus de 40 ans.',
      'Pour nous, nos clients passent avant tout. Nous recherchons toujours le meilleur pour eux et pour leurs véhicules, en qualité comme en prix, avec un service personnel, honnête et professionnel.',
      'Nous travaillons avec les marques les plus reconnues et des pièces détachées officielles, toujours au meilleur rapport qualité-prix. En tant que garage agréé AD Parts, nous garantissons la qualité et le professionnalisme de chaque intervention.',
    ],
  },
  form: {
    title: 'Rendez-vous ou devis',
    subtitle:
      'Remplissez le formulaire et nous vous répondrons dès que possible pendant les heures d’ouverture. En cas d’urgence, appelez-nous.',
    kindLegend: 'De quoi avez-vous besoin ?',
    kinds: { appointment: 'Rendez-vous', quote: 'Devis', enquiry: 'Question' },
    sections: { contact: 'Vos coordonnées', vehicle: 'Votre véhicule', request: 'Votre demande' },
    fields: {
      name: 'Nom et prénom',
      phone: 'Téléphone',
      email: 'E-mail',
      emailHint: 'Si vous l’indiquez, nous vous enverrons une copie de votre demande.',
      plate: 'Immatriculation',
      vehicle: 'Marque et modèle',
      vehiclePlaceholder: 'Ex. : Seat León 1.6 TDI 2018',
      mileage: 'Kilométrage approximatif',
      services: 'Service',
      servicesHint: 'Vous pouvez en cocher plusieurs.',
      date: 'Jour souhaité',
      dateHint: 'Du lundi au vendredi (le vendredi, de 8:00 à 15:00 seulement). Nous confirmons l’heure par téléphone.',
      slot: 'Moment de la journée',
      slots: { morning: 'Matin (8:30–13:30)', afternoon: 'Après-midi (16:00–19:15)' },
      pickup: 'Je souhaite que vous veniez chercher ma voiture (selon disponibilité)',
      message: 'Dites-nous ce dont vous avez besoin',
      messagePlaceholder: 'Bruits, voyants allumés, depuis quand…',
      optional: 'facultatif',
      honeypot: 'Ne remplissez pas ce champ',
    },
    privacy: {
      pre: 'J’ai lu et j’accepte la',
      link: 'politique de confidentialité',
      post: '.',
      basicInfo:
        'Responsable : TALLERES EMAR EL CAMPELLO, S.L.U. Finalité : traiter votre demande de rendez-vous, de devis ou d’information. Base juridique : votre consentement et des mesures précontractuelles. Destinataires : nous ne cédons pas vos données à des tiers sauf obligation légale ; le formulaire est transmis via Google ou, à défaut, via FormSubmit. Droits : accès, rectification, effacement et les autres expliqués dans la politique de confidentialité.',
    },
    submit: 'Envoyer la demande',
    sending: 'Envoi…',
    successTitle: 'Demande envoyée !',
    successText:
      'Merci. Nous vous appellerons dès que possible pour la confirmer. Le rendez-vous n’est confirmé qu’après notre appel.',
    another: 'Envoyer une autre demande',
    failure: 'Nous n’avons pas pu envoyer le formulaire. Réessayez ou appelez-nous au',
    errorSummary: 'Vérifiez les champs signalés :',
    errors: {
      required: 'Ce champ est obligatoire.',
      email: 'Saisissez une adresse e-mail valide.',
      phone: 'Saisissez un numéro valide (9 chiffres ou avec l’indicatif international).',
      plate: 'Saisissez une immatriculation valide.',
      mileage: 'Uniquement des chiffres.',
      date: 'Saisissez une date valide.',
      closedDay: 'Le garage est fermé ce jour-là. Choisissez du lundi au vendredi.',
      closedSlot: 'Le garage est fermé le vendredi après-midi. Choisissez le matin ou un autre jour.',
      tooSoon: 'Choisissez un jour à partir de demain.',
      tooFar: 'Choisissez un jour dans les 90 prochains jours.',
      tooLong: 'Le texte est trop long.',
      privacy: 'Vous devez accepter la politique de confidentialité pour envoyer le formulaire.',
    },
  },
  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        q: 'Dois-je prendre rendez-vous ?',
        a: 'Nous vous le conseillons pour vous recevoir sans attente. Utilisez le formulaire, appelez-nous ou écrivez-nous sur WhatsApp : nous confirmons le jour et l’heure.',
      },
      {
        q: 'Est-ce que je perds la garantie constructeur si j’entretiens ma voiture ici ?',
        a: 'Non. La réglementation européenne permet l’entretien dans un garage indépendant sans perdre la garantie, à condition de suivre les préconisations du constructeur et d’utiliser des pièces de qualité équivalente.',
      },
      {
        q: 'Faites-vous un devis avant de réparer ?',
        a: 'Oui. Avant de commencer, nous vous expliquons ce dont le véhicule a besoin et combien cela coûte. Vous pouvez aussi demander un devis sur ce site.',
      },
      {
        q: 'Quelle garantie ont les réparations ?',
        a: 'Chaque réparation bénéficie au minimum de la garantie légale : 3 mois ou 2 000 km, pièces et main-d’œuvre comprises, ou de celle des pièces si elle est plus longue.',
      },
      {
        q: 'Faites-vous le pré-contrôle et emmenez-vous la voiture à l’ITV ?',
        a: 'Oui. Nous vérifions le véhicule avant l’inspection et, si vous le souhaitez, nous l’emmenons à l’ITV.',
      },
      {
        q: 'Venez-vous chercher la voiture à domicile ?',
        a: 'Oui, nous récupérons et rendons le véhicule à domicile ou sur votre lieu de travail, selon disponibilité. Indiquez-le lors de votre demande.',
      },
    ],
  },
  contact: {
    title: 'Contact et accès',
    subtitle: 'Calle San Ramón, 32 · El Campello (Alicante)',
    address: 'Adresse',
    hours: 'Horaires',
    hoursText: 'Du lundi au jeudi : 8:30–13:30 et 16:00–19:15 · Vendredi : 8:00–15:00',
    phone: 'Téléphone',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    mapTitle: 'Carte de Talleres EMAR El Campello sur Google Maps',
    mapBlocked: 'La carte Google Maps est désactivée car vous n’avez pas accepté ses cookies.',
    mapLoad: 'Accepter les cookies et afficher la carte',
    mapOpen: 'Ouvrir dans Google Maps',
  },
  legal: {
    notice: 'Mentions légales',
    privacy: 'Politique de confidentialité',
    cookies: 'Politique de cookies',
    cookieSettings: 'Paramètres des cookies',
    rights: 'Tous droits réservés.',
    bindingVersion: 'Les textes juridiques sont publiés en espagnol, qui est la version juridiquement contraignante.',
  },
  cookieBanner: {
    label: 'Avis sur les cookies',
    text: 'Nous utilisons nos propres cookies nécessaires au fonctionnement du site et, uniquement si vous les acceptez, des cookies de Google pour afficher la carte du garage.',
    accept: 'Accepter les cookies',
    reject: 'Refuser',
  },
  languageSuggestion: {
    text: 'Ce site est aussi disponible en français.',
    yes: 'Voir en français',
    no: 'Rester en espagnol',
  },
  floating: { whatsapp: 'Écrivez-nous sur WhatsApp', call: 'Appelez-nous' },
  notFound: {
    title: 'Page introuvable',
    text: 'La page que vous cherchez n’existe pas ou a été déplacée.',
    back: 'Retour à l’accueil',
  },
  redirect: { text: 'Cette page a été déplacée. Si vous n’êtes pas redirigé automatiquement, cliquez ici :' },
};
