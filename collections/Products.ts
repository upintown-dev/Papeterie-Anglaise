import type { CollectionConfig } from 'payload';
import {
  lexicalEditor,
  BoldFeature,
  ItalicFeature,
  UnorderedListFeature,
  OrderedListFeature,
  ParagraphFeature,
  InlineToolbarFeature,
  FixedToolbarFeature,
} from '@payloadcms/richtext-lexical';
import { adminOnlyField, isStaff } from '../lib/access';
import { revalidateCatalogue } from '../lib/revalidate';
import { toSlug, uniqueSlug } from '../lib/slug';

type Variant = {
  name?: string;
  sku?: string;
  price?: number;
  isDefault?: boolean;
};

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Produit', plural: 'Produits' },
  trash: true,
  versions: { drafts: true, maxPerDoc: 10 },
  admin: {
    useAsTitle: 'name',
    group: 'Mon catalogue',
    hideAPIURL: true,
    description:
      'Les produits « Publié » sont visibles sur le site. Les « Brouillon » ne sont visibles que par vous.',
    defaultColumns: ['name', 'price', 'category', '_status'],
    preview: (doc) =>
      doc?.id
        ? `${process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'}/apercu/${doc.id}`
        : null,
  },
  access: {
    read: ({ req: { user } }) =>
      user ? true : { _status: { equals: 'published' } },
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  fields: [
    {
      name: 'images',
      type: 'upload',
      label: 'Photos',
      relationTo: 'media',
      hasMany: true,
      required: true,
      minRows: 1,
      maxRows: 10,
      admin: {
        description:
          'Glissez vos photos ici (10 maximum). La première est la photo principale.',
      },
    },
    {
      name: 'name',
      type: 'text',
      label: 'Nom du produit',
      required: true,
      admin: { placeholder: 'Ex. : Carnet en cuir A5' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          type: 'number',
          label: 'Prix (€)',
          min: 0,
          validate: (
            value: number | null | undefined,
            { data }: { data?: { hasVariants?: boolean | null } }
          ) => {
            if (data?.hasVariants) return true;
            if (value === undefined || value === null)
              return 'Indiquez un prix.';
            return value >= 0 || 'Le prix ne peut pas être négatif.';
          },
          admin: {
            width: '50%',
            step: 0.01,
            placeholder: '12,50',
            condition: (data) => !data?.hasVariants,
          },
        },
        {
          name: 'category',
          type: 'relationship',
          label: 'Catégorie',
          relationTo: 'categories',
          required: true,
          hasMany: false,
          admin: { width: '50%', allowEdit: false },
        },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Description',
      required: true,
      editor: lexicalEditor({
        admin: { placeholder: 'Décrivez le produit en quelques phrases…' },
        features: () => [
          FixedToolbarFeature(),
          InlineToolbarFeature(),
          ParagraphFeature(),
          BoldFeature(),
          ItalicFeature(),
          UnorderedListFeature(),
          OrderedListFeature(),
        ],
      }),
    },
    {
      name: 'hasVariants',
      type: 'checkbox',
      label: 'Ce produit existe en plusieurs versions (taille, couleur…)',
      defaultValue: false,
    },
    {
      name: 'variants',
      type: 'array',
      label: 'Versions du produit',
      labels: { singular: 'une version', plural: 'versions' },
      validate: (value, { data }) =>
        !(data as { hasVariants?: boolean })?.hasVariants ||
        (Array.isArray(value) && value.length > 0) ||
        'Ajoutez au moins une version, ou décochez la case ci-dessus.',
      admin: {
        condition: (data) => data?.hasVariants === true,
        description:
          'Le site affichera « À partir de » avec le prix le plus bas.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'name',
              type: 'text',
              label: 'Nom de la version',
              required: true,
              admin: { width: '60%', placeholder: 'Ex. : Bleu, ou A4' },
            },
            {
              name: 'price',
              type: 'number',
              label: 'Prix (€)',
              required: true,
              min: 0,
              admin: { width: '40%', step: 0.01 },
            },
          ],
        },
        {
          name: 'sku',
          type: 'text',
          label: 'Référence (SKU)',
          admin: {
            condition: adminOnlyField,
            description: 'Générée automatiquement si laissée vide.',
          },
        },
        {
          name: 'isDefault',
          type: 'checkbox',
          label: 'Version par défaut',
          defaultValue: false,
          admin: { condition: adminOnlyField },
        },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: "Mettre en avant sur la page d'accueil",
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: "L'accueil montre les 3 derniers produits mis en avant.",
      },
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Adresse web (slug)',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        condition: adminOnlyField,
        description:
          'Générée à la création. La modifier casse les liens existants.',
      },
    },
    {
      type: 'collapsible',
      label: 'Référencement (SEO)',
      admin: {
        initCollapsed: true,
        condition: adminOnlyField,
        description: 'Optionnel — généré automatiquement si laissé vide.',
      },
      fields: [
        { name: 'seoMetaTitle', type: 'text', label: 'Titre SEO' },
        {
          name: 'seoMetaDescription',
          type: 'textarea',
          label: 'Description SEO',
          admin: { description: 'Maximum 155 caractères.' },
        },
        {
          name: 'seoOgImage',
          type: 'upload',
          label: 'Image de partage',
          relationTo: 'media',
        },
      ],
    },
  ],
  hooks: {
    afterChange: [() => revalidateCatalogue()],
    afterDelete: [() => revalidateCatalogue()],
    beforeValidate: [
      async ({ data, originalDoc, req }) => {
        if (!data) return data;

        const name = data.name ?? originalDoc?.name;
        if (!(data.slug ?? originalDoc?.slug) && name) {
          data.slug = await uniqueSlug(req.payload, name, {
            collection: 'products',
            id: originalDoc?.id,
          });
        }

        // Partial updates (trash, featured…) don't carry the variants
        if (data.hasVariants === false) data.variants = [];
        if (data.hasVariants && Array.isArray(data.variants)) {
          const slug = data.slug ?? originalDoc?.slug ?? 'produit';
          const skus = new Set<string>();
          let hasDefault = false;

          data.variants = data.variants.map((variant: Variant) => {
            const base = variant.sku || toSlug(`${slug}-${variant.name ?? ''}`);
            let sku = base;
            for (let n = 2; skus.has(sku); n++) sku = `${base}-${n}`;
            skus.add(sku);

            const isDefault = Boolean(variant.isDefault) && !hasDefault;
            hasDefault ||= isDefault;
            return { ...variant, sku, isDefault };
          });

          const prices = data.variants
            .map((v: Variant) => v.price)
            .filter((p: unknown): p is number => typeof p === 'number');
          if (prices.length > 0) data.price = Math.min(...prices);
        }

        return data;
      },
    ],
  },
};
