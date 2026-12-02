// Everything the site says lives in this file. Components only lay it out.
// French copy, plain words. Prices in Swiss notation: 490.-  1'900.-
// Before : ; ? ! and inside « » French uses a narrow no-break space (U+202F); a normal space also works.
// `pnpm check` validates prices, the phone number and that every image exists.

// The public address of the site (canonical links, sitemap, social previews). No trailing slash.
export const siteUrl = "https://rive-pixel.vercel.app";

// The studio's name, written like the wordmark (lowercase, final dot drawn in blue by the logo).
export const studioName = "rive & pixel";

// The lowest price of the offer: shown in the first screen and on the Essentiel package.
export const startingPrice = "490.-";

// Danny's phone. `e164` is used for the call and WhatsApp links, the two others are shown.
export const phone = {
  e164: "+41786571694",
  international: "+41 78 657 16 94",
  local: "078 657 16 94",
};

// The text already typed in WhatsApp when someone taps a WhatsApp button.
export const whatsappMessage = "Bonjour Danny, j’aimerais parler du site de mon commerce.";

// The studio's postal address (legal pages, contact band, search engines).
export const address = {
  street: "Rue du Vidollet 9",
  postalCode: "1202",
  city: "Genève",
  countryCode: "CH",
  country: "Suisse",
};

// The two people behind the studio, as named on the legal pages.
export const owners = "Amine Benlaroui et Danny Petitguyot";

// Browser tab title, Google snippet and social preview text.
export const seo = {
  title: "rive & pixel. Studio web à Genève",
  description:
    "Studio web à Genève pour les commerces locaux. Sites dès 490.-, premier rendez-vous gratuit.",
  // Short description for Google's business listing (structured data).
  businessDescription:
    "Sites web pour les commerces locaux de Genève et de Suisse romande : boutiques, restaurants, salons, artisans, cabinets.",
  // Alt text of the generated social preview image.
  imageAlt: "rive & pixel. Les commerces locaux méritent de grands sites. Studio web à Genève, sites dès 490.-",
};

// Menu at the top of every page. `id` is the section it scrolls to on the home page.
export const nav = [
  { id: "realisations", label: "Réalisations" },
  { id: "offre", label: "Offre" },
  { id: "methode", label: "Méthode" },
  { id: "equipe", label: "Équipe" },
  { id: "contact", label: "Contact" },
];

// Button labels and accessible names used in several places.
export const labels = {
  skipLink: "Aller au contenu",
  homeLink: "rive & pixel., accueil",
  headerButton: "Nous écrire",
  whatsappIconButton: "Écrire à Danny sur WhatsApp",
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
  menuName: "Sections",
  writeToDanny: "Écrire à Danny sur WhatsApp",
  callDanny: `Appeler le ${phone.local}`,
  whatsapp: "WhatsApp",
  call: "Appeler",
};

// First screen of the home page.
export const hero = {
  place: "Studio web à Genève",
  title: "Les commerces locaux méritent de grands sites.",
  lead: "Nous faisons le site de votre commerce : trouvé sur Google, clair en quelques secondes sur un téléphone, pour que vos clients réservent ou vous appellent.",
  // The two short facts under the buttons.
  facts: [
    { label: "Sites", value: `dès ${startingPrice}`, note: "en francs, hors TVA" },
    { label: "Premier rendez-vous", value: "gratuit", note: "30 minutes, à Genève ou en vidéo" },
  ],
  // The two screens on the right (or below on a phone): a large one and a smaller one over its corner.
  screens: [
    {
      src: "/work/itstime-barber/hero.jpg",
      width: 1600,
      height: 910,
      alt: "Page d’accueil du site d’It’s Time Barber, salon de coiffure à Lausanne",
    },
    {
      src: "/work/itstime-barber/services.jpg",
      width: 1600,
      height: 910,
      alt: "It’s Time Barber, la page des services et des prix",
    },
  ],
  caption: "Le site d’It’s Time Barber, barbier à Lausanne.",
};

// A screenshot of a client site. Files live in public/work/<slug>/, 1600 px wide.
export type Screen = { src: string; width: number; height: number; alt: string };

// One row of the "Réalisations" section. Rows alternate panel colour and side automatically.
export type Work = {
  slug: string; // folder name in public/work/
  name: string; // the client's name, as a heading
  summary: string; // one sentence on what the site does
  kind: string; // the type of site, before the link
  url: string; // the live site
  urlLabel: string; // the link text
  main: Screen; // the large screen
  side: [Screen, Screen]; // the two smaller screens beside it
};

export const workSection = {
  title: "Réalisations",
  lead: "Deux sites en ligne, montrés avec leurs vrais écrans.",
};

// Client sites shown, top to bottom. Only real, live sites, described with facts the client agrees to.
export const works: Work[] = [
  {
    slug: "itstime-barber",
    name: "It’s Time Barber",
    summary:
      "Le site d’un barbier à Lausanne : services, prix, galerie, et la réservation reliée à l’outil du salon.",
    kind: "Site vitrine avec réservation",
    url: "https://www.itstime-barber.ch",
    urlLabel: "itstime-barber.ch",
    main: {
      src: "/work/itstime-barber/services.jpg",
      width: 1600,
      height: 910,
      alt: "It’s Time Barber, la page des services et des prix",
    },
    side: [
      {
        src: "/work/itstime-barber/reservation.jpg",
        width: 1600,
        height: 730,
        alt: "It’s Time Barber, la réservation en ligne",
      },
      {
        src: "/work/itstime-barber/about.jpg",
        width: 1600,
        height: 910,
        alt: "It’s Time Barber, la page À propos",
      },
    ],
  },
  {
    slug: "simpleje",
    name: "SimpleJE",
    summary:
      "Le site d’une artiste couturière lausannoise qui travaille la seconde main, et de son défilé solidaire. La collecte : CHF 32'305 de 137 donateurs.",
    kind: "Site d’événement et de collecte",
    url: "https://simpleje.ch",
    urlLabel: "simpleje.ch",
    main: {
      src: "/work/simpleje/hero.jpg",
      width: 1600,
      height: 909,
      alt: "SimpleJE, la page d’accueil de l’exposition",
    },
    side: [
      {
        src: "/work/simpleje/testimony.jpg",
        width: 1600,
        height: 910,
        alt: "SimpleJE, les témoignages des donateurs",
      },
      {
        src: "/work/simpleje/about.jpg",
        width: 1600,
        height: 911,
        alt: "SimpleJE, la page de la créatrice",
      },
    ],
  },
];

// A package of the offer. `price` is a Swiss amount ("1'900.-"); `priceText` replaces it when there is no fixed price.
export type Package = {
  name: string;
  forWhom: string;
  price?: string;
  priceText?: string;
  delay: string;
  includes: string[];
};

// The four packages of the offer, left to right.
const packages: Package[] = [
  {
    name: "Essentiel",
    forWhom: "Pour un commerce qui n’a pas encore de site.",
    price: startingPrice,
    delay: "En ligne en 1 semaine",
    includes: [
      "Une page, pensée d’abord pour le téléphone",
      "Fiche Google Business créée",
      "Contact par WhatsApp et téléphone",
    ],
  },
  {
    name: "Vitrine",
    forWhom: "Pour un commerce qui doit exister en ligne.",
    price: "1'900.-",
    delay: "En ligne en 2 à 3 semaines",
    includes: [
      "Jusqu’à 5 pages, pensées d’abord pour le téléphone",
      "Fiche Google Business créée",
      "Bases du référencement local",
      "Contact par WhatsApp et téléphone",
    ],
  },
  {
    name: "Réservation & commande",
    forWhom: "Pour un salon, un restaurant, un cabinet.",
    price: "3'900.-",
    delay: "En ligne en 3 à 5 semaines",
    includes: [
      "Tout Vitrine, plus :",
      "Réservation ou commande : Salonkee, Calendly, TheFork… ou intégrée",
      "Carte ou prestations tenues à jour",
    ],
  },
  {
    name: "Sur mesure",
    forWhom: "Une boutique en ligne, un outil web.",
    priceText: "Sur devis",
    delay: "Délai fixé dans la proposition",
    includes: ["Construit pour le besoin", "Prix fixe, donné après un premier rendez-vous"],
  },
];

export const offer = {
  title: "Offre et prix",
  lead: "Un prix fixe, annoncé avant de commencer. Vous savez ce que vous payez et quand le site sera en ligne.",
  fromWord: "dès", // shown before each price
  packages, // the four packages, defined above
  // The monthly care plan, under the packages.
  upkeep: {
    name: "Entretien",
    price: "49.-",
    per: "par mois, après la mise en ligne",
    text: "Hébergement, mises à jour, petites modifications chaque mois, et une vérification que le site reste en ligne.",
  },
  // The free first meeting, beside the care plan.
  firstMeeting: {
    name: "Premier rendez-vous gratuit",
    text: "30 minutes, à Genève ou en vidéo. On parle de votre commerce et de vos clients.",
    button: "Le réserver sur WhatsApp",
  },
  note: "Prix en francs suisses, hors TVA. « Dès » : le prix final est fixé dans la proposition, avant tout travail.",
};

export const method = {
  title: "Méthode",
  lead: "Quatre étapes. Vous connaissez le prix avant que nous construisions, et vous voyez le site chaque semaine.",
  stepWord: "Étape", // shown before each step number
  steps: [
    { name: "Rencontre", text: "Ce dont votre commerce a besoin, et qui sont vos clients." },
    { name: "Proposition", text: "Un design et un prix fixe, avant de construire quoi que ce soit." },
    { name: "Construction", text: "Montrée chaque semaine sur un vrai lien, que vous ouvrez sur votre téléphone." },
    { name: "Mise en ligne", text: "Puis le suivi : nous restons joignables pour les questions et les changements." },
  ],
};

export const team = {
  title: "Équipe",
  lead: "Deux personnes, à Genève. Danny est votre contact.",
  // The large panel, built around the phone number.
  contactPerson: {
    name: "Danny Petitguyot",
    role: "Dirige le studio. C’est lui qui vous répond et vous rencontre.",
    note: "Le premier rendez-vous est gratuit : 30 minutes, à Genève ou en vidéo.",
  },
  // The panel with a portrait (file in public/team/).
  maker: {
    name: "Amine Benlaroui",
    role: "Design et développement. Il dessine et construit les sites.",
    portrait: { src: "/team/amine-benlaroui.png", width: 1086, height: 1448, alt: "Amine Benlaroui" },
  },
};

// The dark band at the bottom of the home page.
export const contact = {
  title: "Parlons de votre commerce.",
  lead: "Le premier rendez-vous est gratuit : 30 minutes, à Genève ou en vidéo.",
  phoneLabel: "WhatsApp et téléphone",
  addressLabel: "Adresse",
};

export const footer = {
  legalLink: "Mentions légales",
  privacyLink: "Confidentialité",
};

// A legal page: a title, a date and sections of paragraphs.
export type LegalPage = {
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const addressLine = `${address.street}, ${address.postalCode} ${address.city}`;

export const legalNotice: LegalPage = {
  title: "Mentions légales",
  description: "Qui édite le site rive & pixel., où il est hébergé, et comment nous joindre.",
  updated: "Mis à jour le 1er décembre 2026",
  sections: [
    {
      heading: "Éditeurs",
      paragraphs: [
        `${owners}, ${addressLine}, ${address.country}.`,
        "rive & pixel. n’est pas encore une société inscrite au registre du commerce.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [`Par WhatsApp ou par téléphone au ${phone.international}.`],
    },
    {
      heading: "Hébergement",
      paragraphs: ["Le site est hébergé par Vercel Inc., aux États-Unis (vercel.com)."],
    },
    {
      heading: "Contenus",
      paragraphs: [
        "Les textes, le logo et le design de ce site appartiennent à leurs éditeurs.",
        "Les captures d’écran montrent des sites que nous avons réalisés. Leurs textes et leurs images appartiennent à leurs propriétaires.",
        "La police Host Grotesk est publiée sous licence SIL Open Font License.",
      ],
    },
  ],
};

export const privacy: LegalPage = {
  title: "Confidentialité",
  description: "Les données que le site rive & pixel. traite, selon la loi suisse sur la protection des données (nLPD).",
  updated: "Mis à jour le 1er décembre 2026",
  sections: [
    {
      heading: "Responsables",
      paragraphs: [`${owners}, ${addressLine}. Pour toute question : ${phone.international}, par WhatsApp ou par téléphone.`],
    },
    {
      heading: "Ce que le site ne fait pas",
      paragraphs: [
        "Le site ne dépose aucun cookie, ne mesure pas l’audience et ne contient aucun outil de suivi ni de publicité. Il n’a pas de formulaire.",
        "Si cela change un jour, cette page le dira avant.",
      ],
    },
    {
      heading: "Hébergement",
      paragraphs: [
        "Le site est hébergé par Vercel Inc. Pour afficher les pages et protéger le site, Vercel enregistre des données techniques de chaque visite : adresse IP, navigateur, pages demandées, date et heure. Ces données peuvent être traitées hors de Suisse, notamment aux États-Unis. Nous ne les utilisons pas pour vous identifier.",
      ],
    },
    {
      heading: "Quand vous nous écrivez ou nous appelez",
      paragraphs: [
        "Votre nom, votre numéro et votre message servent seulement à vous répondre et à préparer votre projet. Nous ne les transmettons à personne et ne les gardons pas plus longtemps que nécessaire.",
        "Un message WhatsApp passe par WhatsApp (Meta), selon ses propres règles de confidentialité.",
      ],
    },
    {
      heading: "Vos droits",
      paragraphs: [
        "Vous pouvez demander quelles données nous avons sur vous, les faire corriger ou supprimer. Écrivez-nous ou appelez-nous au numéro ci-dessus.",
      ],
    },
  ],
};

export const notFound = {
  title: "Cette page n’existe pas.",
  text: "L’adresse est peut-être mal écrite, ou la page a changé de place.",
  button: "Retour à l’accueil",
};

// The page /qr, shown on Danny's or Amine's phone to a shop owner, who scans it to open the site.
// Not linked from the site and not indexed. The code always points to `siteUrl`.
export const qrPage = {
  title: "Scannez pour voir notre site",
  text: "Ouvrez l’appareil photo de votre téléphone et visez le code.",
  alt: "QR-code qui ouvre le site de rive & pixel",
};
