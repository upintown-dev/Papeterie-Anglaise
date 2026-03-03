/**
 * Seed script — données de démonstration Papeterie Anglaise
 *
 * Usage :
 *   npm run seed
 *
 * ⚠ Supprime tous les produits, catégories et médias existants.
 *    Les utilisateurs sont conservés.
 */

import { getPayload } from 'payload';
import config from '../payload.config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const IMAGES_DIR = path.resolve(__dirname, '../public/images');

const MIMETYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
};

async function main(): Promise<void> {
  const payload = await getPayload({ config });

  // ── 1. Nettoyage ────────────────────────────────────────────
  console.log('🗑  Suppression des données existantes…');

  await payload.delete({
    collection: 'products',
    where: { id: { exists: true } },
    overrideAccess: true,
  });
  await payload.delete({
    collection: 'categories',
    where: { id: { exists: true } },
    overrideAccess: true,
  });
  await payload.delete({
    collection: 'media',
    where: { id: { exists: true } },
    overrideAccess: true,
  });

  // ── 2. Upload des images ─────────────────────────────────────
  console.log('📸 Upload des images…');

  const upload = async (filename: string, alt: string) => {
    const filepath = path.join(IMAGES_DIR, filename);
    const ext = path.extname(filename).toLowerCase();
    const buffer = fs.readFileSync(filepath);
    return payload.create({
      collection: 'media',
      data: { alt },
      file: {
        data: buffer,
        mimetype: MIMETYPES[ext] ?? 'image/jpeg',
        name: filename,
        size: buffer.length,
      },
      overrideAccess: true,
    });
  };

  const [
    imgBook,
    imgStylo,
    imgCorro,
    imgWedding,
    imgAgenda,
    imgDessin,
    imgCalendar,
    imgTypography,
  ] = await Promise.all([
    upload('book.webp', 'Cahier à couverture rigide'),
    upload('stylo.avif', 'Stylo plume élégant'),
    upload('correspondance.webp', 'Papier de correspondance'),
    upload('wedding.jpg', 'Cachet de cire sur enveloppe'),
    upload('agenda.avif', 'Agenda annuel en cuir'),
    upload('dessin.avif', 'Calligraphie et écriture artistique'),
    upload('calendar.avif', 'Carnet de planification'),
    upload('typography.avif', 'Typographie et lettrines'),
  ]);

  console.log('  ✓ 8 images téléversées');

  // ── 3. Catégories ────────────────────────────────────────────
  console.log('📂 Création des catégories…');

  const [catCahiers, catStylos, catPapier, catSceaux, catAgendas] =
    await Promise.all([
      payload.create({
        collection: 'categories',
        data: {
          name: 'Cahiers & Carnets',
          slug: 'cahiers-carnets',
          image: imgBook.id,
        },
        overrideAccess: true,
      }),
      payload.create({
        collection: 'categories',
        data: {
          name: 'Stylos & Écriture',
          slug: 'stylos-ecriture',
          image: imgStylo.id,
        },
        overrideAccess: true,
      }),
      payload.create({
        collection: 'categories',
        data: {
          name: 'Papier & Enveloppes',
          slug: 'papier-enveloppes',
          image: imgCorro.id,
        },
        overrideAccess: true,
      }),
      payload.create({
        collection: 'categories',
        data: {
          name: 'Sceaux & Cachets',
          slug: 'sceaux-cachets',
          image: imgWedding.id,
        },
        overrideAccess: true,
      }),
      payload.create({
        collection: 'categories',
        data: {
          name: 'Agendas & Planners',
          slug: 'agendas-planners',
          image: imgAgenda.id,
        },
        overrideAccess: true,
      }),
    ]);

  console.log('  ✓ 5 catégories créées');

  // ── 4. Produits ──────────────────────────────────────────────
  console.log('📦 Création des produits…');

  type Variant = {
    name: string;
    sku: string;
    price: number;
    isDefault: boolean;
  };
  type ProductInput = {
    name: string;
    slug: string;
    description: string;
    category: number;
    images: { image: number; alt: string }[];
    hasVariants: boolean;
    price: number;
    variants?: Variant[];
  };

  const products: ProductInput[] = [
    // ── Cahiers & Carnets ──────────────────────────────────────
    {
      name: 'Carnet à couverture rigide',
      slug: 'carnet-couverture-rigide',
      description:
        'Carnet en papier ivoire 90 g/m² avec couverture rigide, couture Smyth pour une ouverture à plat parfaite. Idéal pour les notes du quotidien, les croquis ou la prise de notes en réunion. Dos toilé et fermeture à élastique.',
      category: catCahiers.id,
      images: [{ image: imgBook.id, alt: 'Carnet à couverture rigide' }],
      hasVariants: true,
      price: 18.5,
      variants: [
        {
          name: 'Format A6 — 96 pages',
          sku: 'CAR-A6-001',
          price: 18.5,
          isDefault: true,
        },
        {
          name: 'Format A5 — 160 pages',
          sku: 'CAR-A5-001',
          price: 24.0,
          isDefault: false,
        },
        {
          name: 'Format A4 — 192 pages',
          sku: 'CAR-A4-001',
          price: 32.0,
          isDefault: false,
        },
      ],
    },
    {
      name: 'Cahier en toile de lin naturel',
      slug: 'cahier-toile-lin-naturel',
      description:
        "Cahier artisanal recouvert d'une toile de lin naturel non teintée, avec 200 pages en papier vergé crème 80 g/m². La reliure cousue main garantit une tenue exceptionnelle dans la durée. Signet intégré et pochette intérieure.",
      category: catCahiers.id,
      images: [{ image: imgBook.id, alt: 'Cahier en toile de lin naturel' }],
      hasVariants: false,
      price: 34.0,
    },
    {
      name: 'Carnet en cuir pleine fleur',
      slug: 'carnet-cuir-pleine-fleur',
      description:
        "Carnet de luxe en cuir pleine fleur tanné à l'ancienne, intérieur en papier 100 g/m². Chaque exemplaire est unique grâce aux variations naturelles du cuir. Fermeture par lanière, marque-pages et élastique de maintien. Format A5.",
      category: catCahiers.id,
      images: [
        { image: imgBook.id, alt: 'Carnet en cuir pleine fleur' },
        { image: imgTypography.id, alt: 'Détail de la couverture en cuir' },
      ],
      hasVariants: true,
      price: 62.0,
      variants: [
        {
          name: 'Cuir noir — A5',
          sku: 'CUI-NOI-A5',
          price: 62.0,
          isDefault: true,
        },
        {
          name: 'Cuir havane — A5',
          sku: 'CUI-HAV-A5',
          price: 62.0,
          isDefault: false,
        },
        {
          name: 'Cuir cognac — A5',
          sku: 'CUI-COG-A5',
          price: 62.0,
          isDefault: false,
        },
      ],
    },

    // ── Stylos & Écriture ──────────────────────────────────────
    {
      name: "Porte-plume en bois d'érable",
      slug: 'porte-plume-bois-erable',
      description:
        "Porte-plume tourné à la main dans un bois d'érable massif, compatible avec les plumes Leonardt et Gillot. Sa forme ergonomique assure un maintien confortable pour de longues sessions d'écriture ou de calligraphie. Livré avec une plume medium.",
      category: catStylos.id,
      images: [{ image: imgStylo.id, alt: "Porte-plume en bois d'érable" }],
      hasVariants: false,
      price: 42.0,
    },
    {
      name: 'Stylo plume à piston',
      slug: 'stylo-plume-piston',
      description:
        "Stylo plume de qualité supérieure équipé d'un mécanisme à piston en résine acrylique noire avec garnitures en or 23K. Compatible avec toutes les encres standards. Corps hexagonal antidérapant, capuchon à visser. Écriture fluide et régulière.",
      category: catStylos.id,
      images: [
        { image: imgStylo.id, alt: 'Stylo plume à piston' },
        { image: imgDessin.id, alt: 'Détail de la plume' },
      ],
      hasVariants: true,
      price: 78.0,
      variants: [
        {
          name: 'Plume extra-fine (EF)',
          sku: 'STY-PIS-EF',
          price: 78.0,
          isDefault: false,
        },
        {
          name: 'Plume fine (F)',
          sku: 'STY-PIS-F',
          price: 78.0,
          isDefault: true,
        },
        {
          name: 'Plume medium (M)',
          sku: 'STY-PIS-M',
          price: 78.0,
          isDefault: false,
        },
        {
          name: 'Plume large (B)',
          sku: 'STY-PIS-B',
          price: 82.0,
          isDefault: false,
        },
      ],
    },
    {
      name: 'Coffret initiation à la calligraphie',
      slug: 'coffret-initiation-calligraphie',
      description:
        "Coffret complet pour débuter la calligraphie anglaise et gothique : 3 porte-plumes en bois, 12 plumes Leonardt assorties, 1 flacon d'encre noire de Chine 30 ml, 5 feuilles de papier calligraphie A4 et un guide d'apprentissage illustré. Idéal comme cadeau.",
      category: catStylos.id,
      images: [
        { image: imgDessin.id, alt: 'Coffret initiation calligraphie' },
        { image: imgStylo.id, alt: 'Plumes incluses dans le coffret' },
      ],
      hasVariants: false,
      price: 54.0,
    },

    // ── Papier & Enveloppes ────────────────────────────────────
    {
      name: 'Papier vélin ivoire 100 g/m²',
      slug: 'papier-velin-ivoire-100g',
      description:
        "Papier vélin de haute qualité, teinte ivoire naturelle, 100 g/m², fabriqué en France. Surface lisse idéale pour l'écriture à la plume, l'impression laser ou jet d'encre. Sans acide pour une conservation exceptionnelle. Ramette de 100 feuilles.",
      category: catPapier.id,
      images: [{ image: imgCorro.id, alt: 'Papier vélin ivoire' }],
      hasVariants: true,
      price: 16.0,
      variants: [
        {
          name: 'Format A5 — 100 feuilles',
          sku: 'VEL-IVO-A5',
          price: 16.0,
          isDefault: true,
        },
        {
          name: 'Format A4 — 100 feuilles',
          sku: 'VEL-IVO-A4',
          price: 22.0,
          isDefault: false,
        },
        {
          name: 'Format A4 — 250 feuilles',
          sku: 'VEL-IVO-A4-250',
          price: 48.0,
          isDefault: false,
        },
      ],
    },
    {
      name: 'Coffret de correspondance premium',
      slug: 'coffret-correspondance-premium',
      description:
        'Coffret élégant contenant 20 feuilles de papier vélin blanc cassé 120 g/m² et 10 enveloppes doublées soie format C5, présenté dans un étui cartonné toilé. Parfait pour une correspondance personnelle ou professionnelle de prestige.',
      category: catPapier.id,
      images: [
        { image: imgCorro.id, alt: 'Coffret de correspondance premium' },
      ],
      hasVariants: false,
      price: 38.0,
    },
    {
      name: 'Enveloppes doublées soie',
      slug: 'enveloppes-doublees-soie',
      description:
        "Enveloppes de prestige en papier vergé 100 g/m², doublées intérieurement d'une soie de couleur assortie. Rabat gommé traditionnel. Idéales pour invitations de mariage, correspondance formelle ou envois de vœux. Boîte de 25 enveloppes.",
      category: catPapier.id,
      images: [{ image: imgCorro.id, alt: 'Enveloppes doublées soie' }],
      hasVariants: true,
      price: 14.0,
      variants: [
        {
          name: 'Format C6 — 25 pièces',
          sku: 'ENV-SOI-C6',
          price: 14.0,
          isDefault: true,
        },
        {
          name: 'Format C5 — 25 pièces',
          sku: 'ENV-SOI-C5',
          price: 18.0,
          isDefault: false,
        },
        {
          name: 'Format DL — 25 pièces',
          sku: 'ENV-SOI-DL',
          price: 16.0,
          isDefault: false,
        },
      ],
    },

    // ── Sceaux & Cachets ───────────────────────────────────────
    {
      name: 'Bâtonnets de cire à cacheter',
      slug: 'batonnets-cire-cacheter',
      description:
        'Cire à cacheter artisanale sans acide, formulée pour une fusion optimale à basse température. Idéale pour sceller enveloppes, décorer invitations et cartes. Finition brillante et cassante authentique. Boîte de 10 bâtonnets.',
      category: catSceaux.id,
      images: [{ image: imgWedding.id, alt: 'Bâtonnets de cire à cacheter' }],
      hasVariants: true,
      price: 12.0,
      variants: [
        {
          name: 'Noir profond (×10)',
          sku: 'CIRE-NOI-10',
          price: 12.0,
          isDefault: true,
        },
        {
          name: 'Rouge bordeaux (×10)',
          sku: 'CIRE-BOR-10',
          price: 12.0,
          isDefault: false,
        },
        {
          name: 'Or champagne (×10)',
          sku: 'CIRE-OR-10',
          price: 14.0,
          isDefault: false,
        },
        {
          name: 'Ivoire nacré (×10)',
          sku: 'CIRE-IVO-10',
          price: 14.0,
          isDefault: false,
        },
      ],
    },
    {
      name: 'Sceau en laiton massif',
      slug: 'sceau-laiton-massif',
      description:
        'Sceau artisanal en laiton massif coulé et gravé à la main, monté sur manche en bois de rosewood. Motifs disponibles : initiales, fleur de lys, armoiries classiques, étoile à cinq branches. Diamètre : 2,5 cm. Fabriqué sur commande.',
      category: catSceaux.id,
      images: [{ image: imgWedding.id, alt: 'Sceau en laiton massif' }],
      hasVariants: false,
      price: 68.0,
    },
    {
      name: 'Pistolet à colle pour cire',
      slug: 'pistolet-colle-cire',
      description:
        "Alternative moderne à la cire traditionnelle : pistolet à colle chaude conçu pour les bâtonnets de cire à cacheter. Température d'application précisément contrôlée pour une fusion parfaite et sans brûlures. Livré sans bâtonnet.",
      category: catSceaux.id,
      images: [
        { image: imgWedding.id, alt: 'Pistolet à colle pour cire à cacheter' },
      ],
      hasVariants: false,
      price: 28.0,
    },

    // ── Agendas & Planners ─────────────────────────────────────
    {
      name: 'Agenda annuel en cuir souple',
      slug: 'agenda-annuel-cuir-souple',
      description:
        "Agenda annuel de prestige en cuir souple grainé, présentation une semaine sur deux pages. Papier ivoire 90 g/m² résistant à l'encre des plumes. Comprend un répertoire, des pages de notes et une pochette. Fermeture à élastique et porte-stylo intégré.",
      category: catAgendas.id,
      images: [{ image: imgAgenda.id, alt: 'Agenda annuel en cuir souple' }],
      hasVariants: true,
      price: 52.0,
      variants: [
        {
          name: 'Format de poche (A6)',
          sku: 'AGE-CUI-A6',
          price: 52.0,
          isDefault: false,
        },
        {
          name: 'Format standard (A5)',
          sku: 'AGE-CUI-A5',
          price: 68.0,
          isDefault: true,
        },
      ],
    },
    {
      name: 'Bullet Journal édition prestige',
      slug: 'bullet-journal-prestige',
      description:
        'Bullet journal format A5, papier pointillé 120 g/m² blanc chamois. 240 pages numérotées, index intégré, 3 marque-pages, pochette extensible et fermeture à élastique. Couverture souple au grain discret.',
      category: catAgendas.id,
      images: [
        { image: imgAgenda.id, alt: 'Bullet journal prestige' },
        { image: imgCalendar.id, alt: 'Intérieur pointillé du bullet journal' },
      ],
      hasVariants: false,
      price: 38.0,
    },
    {
      name: 'Carnet de planification hebdomadaire',
      slug: 'carnet-planification-hebdomadaire',
      description:
        "Carnet de 52 semaines non daté pour s'adapter à votre rythme. Chaque double page propose une vue hebdomadaire structurée : liste de priorités, planning horaire et suivi d'habitudes. Format A5, papier 90 g/m².",
      category: catAgendas.id,
      images: [
        { image: imgCalendar.id, alt: 'Carnet de planification hebdomadaire' },
      ],
      hasVariants: false,
      price: 24.0,
    },
  ];

  for (const product of products) {
    await payload.create({
      collection: 'products',
      data: product,
      overrideAccess: true,
    });
    console.log(`  ✓ ${product.name}`);
  }

  console.log('\n✅ Seed terminé — 5 catégories, 15 produits créés.');
  process.exit(0);
}

main().catch((err) => {
  console.error('❌ Erreur lors du seed :', err);
  process.exit(1);
});
