import type { CollectionConfig } from 'payload';
import { ValidationError } from 'payload';
import {
  lexicalEditor,
  BoldFeature,
  ItalicFeature,
  UnorderedListFeature,
  OrderedListFeature,
  ParagraphFeature,
} from '@payloadcms/richtext-lexical';
import { revalidateProducts } from '../lib/revalidate';

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'price', 'status', 'featured'],
    preview: (doc) => {
      const slug = typeof doc?.slug === 'string' ? doc.slug : '';
      const base = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000';
      return slug ? `${base}/produits/${slug}` : null;
    },
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) =>
      ['admin', 'client'].includes(user?.role || ''),
    update: ({ req: { user } }) =>
      ['admin', 'client'].includes(user?.role || ''),
    delete: ({ req: { user } }) =>
      ['admin', 'client'].includes(user?.role || ''),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
        description:
          'URL du produit — généré automatiquement à la création. À mettre à jour manuellement si vous renommez le produit.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (!value && data?.name) {
              return toSlug(data.name);
            }
            return value;
          },
        ],
      },
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: () => [
          ParagraphFeature(),
          BoldFeature(),
          ItalicFeature(),
          UnorderedListFeature(),
          OrderedListFeature(),
        ],
      }),
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      hasMany: false,
    },
    // Multiple Images
    {
      name: 'images',
      type: 'array',
      label: 'Product Images',
      required: true,
      minRows: 1,
      maxRows: 10,
      labels: {
        singular: 'Image',
        plural: 'Images',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'alt',
          type: 'text',
          admin: {
            description:
              'Alt text for accessibility (optional, defaults to product name)',
          },
        },
      ],
      admin: {
        description: 'First image will be used as the main product image',
      },
    },
    // ── SEO (collapsible — fermé par défaut) ─────────────────
    {
      type: 'collapsible',
      label: 'Référencement (SEO)',
      admin: {
        initCollapsed: true,
        description:
          'Optionnel — ces champs remplacent les métadonnées générées automatiquement.',
      },
      fields: [
        {
          name: 'seoMetaTitle',
          type: 'text',
          label: 'Titre SEO',
          admin: {
            description:
              'Titre affiché dans les résultats de recherche. Par défaut : nom du produit. Maximum 60 caractères recommandés.',
          },
        },
        {
          name: 'seoMetaDescription',
          type: 'textarea',
          label: 'Description SEO',
          admin: {
            description:
              'Description affichée dans les résultats de recherche. Par défaut : début de la description. Maximum 155 caractères.',
          },
        },
        {
          name: 'seoOgImage',
          type: 'upload',
          label: 'Image de partage',
          relationTo: 'media',
          admin: {
            description:
              'Image affichée lors du partage sur les réseaux sociaux. Par défaut : première image du produit.',
          },
        },
      ],
    },
    // ── Sidebar fields ────────────────────────────────────────
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Brouillon', value: 'draft' },
        { label: 'Publié', value: 'published' },
      ],
      defaultValue: 'draft',
      required: true,
      admin: {
        position: 'sidebar',
        description:
          'Brouillon = invisible sur le site. Publié = visible par les visiteurs.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'À la une',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'Affiche ce produit dans le carrousel de la page d\'accueil (section principale). ⚠️ Le produit doit être en statut "Publié" pour apparaître. Maximum 3 produits à la fois.',
      },
    },
    {
      name: 'hasVariants',
      type: 'checkbox',
      label: 'A des variantes',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'Activer si ce produit existe en plusieurs déclinaisons (taille, couleur…)',
      },
    },
    // Base price — hidden when variants are active; auto-calculated in beforeChange
    {
      name: 'price',
      type: 'number',
      label: 'Prix de base (€)',
      min: 0,
      validate: (
        value: number | null | undefined,
        options: { data?: Record<string, unknown> }
      ) => {
        if (!options.data?.hasVariants && (value === undefined || value === null)) {
          return "Le prix de base est requis lorsque le produit n'a pas de variantes.";
        }
        return true;
      },
      admin: {
        position: 'sidebar',
        condition: (data) => !data?.hasVariants,
        description: 'Prix affiché sur le site.',
      },
    },
    // Variants Array
    {
      name: 'variants',
      type: 'array',
      label: 'Déclinaisons',
      minRows: 1,
      labels: {
        singular: 'Déclinaison',
        plural: 'Déclinaisons',
      },
      admin: {
        condition: (data) => data.hasVariants === true,
        description:
          'Définissez les différentes options (taille, couleur, quantité…). Le prix de base sera automatiquement défini sur le prix le plus bas.',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          admin: {
            description: 'ex. "A4 - 100 feuilles", "Bleu", "Grand"',
          },
        },
        {
          name: 'sku',
          type: 'text',
          label: 'Référence (SKU)',
          admin: {
            description:
              'Code de référence unique. Généré automatiquement si laissé vide.',
          },
          hooks: {
            beforeValidate: [
              ({ value, siblingData, data }) => {
                if (value) return value;
                const slug: string = data?.slug ?? 'produit';
                const variantName: string = siblingData?.name ?? '';
                return toSlug(`${slug}-${variantName}`);
              },
            ],
          },
        },
        {
          name: 'price',
          type: 'number',
          required: true,
          min: 0,
          admin: {
            description: 'Prix pour cette déclinaison spécifique',
          },
        },
        {
          name: 'isDefault',
          type: 'checkbox',
          label: 'Déclinaison par défaut',
          defaultValue: false,
          admin: {
            description:
              'Sélectionnée par défaut sur la page produit. Une seule déclinaison peut être par défaut — les doublons sont supprimés automatiquement.',
          },
        },
      ],
      hooks: {
        beforeValidate: [
          ({ value }: { value?: { isDefault?: boolean }[] | null }) => {
            if (value && Array.isArray(value)) {
              let hasDefault = false;
              return value.map((variant: { isDefault?: boolean }) => {
                if (variant.isDefault && !hasDefault) {
                  hasDefault = true;
                  return variant;
                }
                if (variant.isDefault && hasDefault) {
                  return { ...variant, isDefault: false };
                }
                return variant;
              });
            }
            return value;
          },
        ],
      },
    },
  ],
  hooks: {
    afterChange: [() => revalidateProducts()],
    afterDelete: [() => revalidateProducts()],
    beforeChange: [
      ({ data }) => {
        // Normalize variants
        if (!data.hasVariants) {
          data.variants = [];
        } else if (!Array.isArray(data.variants)) {
          data.variants = [];
        }

        // Validate that if hasVariants is true, at least one variant exists
        if (
          data.hasVariants &&
          (!data.variants || data.variants.length === 0)
        ) {
          throw new ValidationError({
            errors: [
              {
                path: 'variants',
                message:
                  'Vous devez définir au moins une déclinaison lorsque "A des variantes" est activé.',
              },
            ],
          });
        }

        // Validate unique SKUs
        if (data.hasVariants && data.variants && data.variants.length > 0) {
          const skus = data.variants
            .map((v: { sku?: string }) => v.sku)
            .filter(Boolean);
          const uniqueSkus = new Set(skus);
          if (skus.length !== uniqueSkus.size) {
            throw new ValidationError({
              errors: [
                {
                  path: 'variants',
                  message:
                    'Chaque déclinaison doit avoir une référence (SKU) unique.',
                },
              ],
            });
          }

          // Auto-set base price to minimum variant price
          const variantPrices = data.variants
            .map((v: { price?: number }) => v.price)
            .filter(
              (p: unknown): p is number => typeof p === 'number' && p >= 0
            );
          if (variantPrices.length > 0) {
            data.price = Math.min(...variantPrices);
          }
        }

        return data;
      },
    ],
  },
};
