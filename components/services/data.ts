export const usageCategories = [
  {
    index: '01',
    label: 'Cérémonies & Événements',
    description:
      "Chaque moment important mérite une invitation à sa hauteur. Faire-part de mariage et de naissance, cartons d'invitation, menus et livrets de cérémonie façonnés avec soin.",
    items: [
      'Faire-part de mariage & naissance',
      "Cartons d'invitation",
      'Menus & cartons de table',
      'Livrets de messe',
      'Souvenirs de communion',
      'Cartons de remerciement',
    ],
    image: '/images/wedding.jpg',
    alt: 'Papeterie de cérémonie artisanale — Papeterie Anglaise Bruxelles',
  },
  {
    index: '02',
    label: 'Correspondance Personnelle',
    description:
      "La correspondance manuscrite a quelque chose d'irremplaçable. Nous l'habillons à votre image avec des cartes qui laissent une impression durable.",
    items: [
      'Cartes de correspondance',
      'Cartons de compliments',
      "Cartons d'œuvre",
      'Cartes de remerciement',
    ],
    image: '/images/correspondance.webp',
    alt: 'Correspondance personnelle sur mesure — Papeterie Anglaise',
  },
  {
    index: '03',
    label: 'Identité Professionnelle',
    description:
      'Votre carte de visite est souvent le premier objet que vous remettez. Elle doit refléter votre soin du détail et une identité visuelle cohérente.',
    items: ['Cartes de visite', 'Entêtes de lettre', 'Enveloppes assorties'],
    image: '/images/business_cards.avif',
    alt: 'Identité professionnelle artisanale — Papeterie Anglaise',
  },
];

export const techniques = [
  {
    index: '01',
    name: 'Typographie',
    pitch:
      "L'impression à caractères mobiles, héritée de Gutenberg. Chaque lettre est assemblée à la main avant d'être pressée dans le papier, garantissant une élégance classique incomparable.",
    ideal: 'Correspondance, cartes de visite, papeterie de bureau',
    image: '/images/typography.avif',
    alt: 'Impression typographique artisanale',
  },
  {
    index: '02',
    name: 'Thermorelief',
    pitch:
      "Une résine est appliquée sur l'encre encore fraîche, puis chauffée au four. Il en résulte un relief brillant et arrondi qui se voit autant qu'il se ressent sous les doigts.",
    ideal: 'Cartes de visite, faire-part, documents représentatifs',
    image: '/images/thermorelief.jpg',
    alt: 'Impression thermorelief sur papier fin',
  },
  {
    index: '03',
    name: 'Taille douce',
    pitch:
      "La gravure au burin dans une plaque de métal permet un rendu d'une finesse et d'un relief exceptionnels. Considérée comme la technique la plus raffinée de l'imprimerie.",
    ideal: 'Papeterie de prestige, correspondance officielle, faire-part',
    image: '/images/tailledouce.avif',
    alt: 'Gravure en taille douce sur métal',
  },
  {
    index: '04',
    name: 'Timbrage',
    pitch:
      'Le papier est comprimé entre deux matrices, laissant une empreinte nette et visible même au verso. Élégant dans sa sobriété, exécutable en une ou plusieurs couleurs.',
    ideal: "Papeterie institutionnelle, cartes d'invitation, correspondance",
    image: '/images/timbrage.webp',
    alt: 'Timbrage artisanal sur papier épais',
  },
  {
    index: '05',
    name: 'Gaufrage',
    pitch:
      "Mise en relief par pression entre deux plaques gravées. Sans encre, il laisse parler le papier lui-même — une discrétion qui force l'attention.",
    ideal: 'Cartes de visite premium, faire-part, couvertures de livrets',
    image: '/images/gaufrage.webp',
    alt: 'Gaufrage artisanal sans encre',
  },
  {
    index: '06',
    name: 'Letterpress',
    pitch:
      "La presse à relief imprime directement dans l'épaisseur du papier. L'empreinte profonde et nette est caractéristique de cette technique artisanale aux origines centenaires.",
    ideal: 'Faire-part, cartes de visite, invitations de caractère',
    image: '/images/letterpress-example.jpg',
    alt: 'Impression letterpress artisanale',
  },
];

export const finitions = [
  'Découpe sur mesure',
  'Pliage',
  'Reliure',
  'Timbrage à sec',
  'Finitions sur demande',
];
