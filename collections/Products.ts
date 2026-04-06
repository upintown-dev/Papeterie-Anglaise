import type { CollectionConfig } from 'payload';
import { revalidateProducts } from '../lib/revalidate';

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'price', 'hasVariants'],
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
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (!value && data?.name) {
              return data.name
                .toLowerCase()
                .replace(/ /g, '-')
                .replace(/[^\w-]+/g, '');
            }
            return value;
          },
        ],
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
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
    // Product Variants Section
    {
      name: 'hasVariants',
      type: 'checkbox',
      label: 'Has Variants',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'Enable if this product has multiple variants (size, color, etc.)',
      },
    },
    // Base price (used when no variants, or as reference price)
    {
      name: 'price',
      type: 'number',
      label: 'Base Price',
      required: true,
      min: 0,
      admin: {
        description: 'Base price (used if no variants, or as starting price)',
      },
    },
    // Variants Array
    {
      name: 'variants',
      type: 'array',
      label: 'Product Variants',
      minRows: 1,
      labels: {
        singular: 'Variant',
        plural: 'Variants',
      },
      admin: {
        condition: (data) => data.hasVariants === true,
        description: 'Define different options like sizes, colors, or bundles',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          admin: {
            description: 'e.g., "A4 - 100 sheets", "Blue", "Large"',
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
                const base = `${slug}-${variantName}`
                  .toLowerCase()
                  .normalize('NFD')
                  .replace(/[\u0300-\u036f]/g, '')
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-+|-+$/g, '');
                return base;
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
            description: 'Price for this specific variant',
          },
        },
        {
          name: 'isDefault',
          type: 'checkbox',
          label: 'Default Variant',
          defaultValue: false,
          admin: {
            description: 'Select this variant by default on product page',
          },
        },
      ],
      hooks: {
        beforeValidate: [
          ({ value }) => {
            // Ensure only one default variant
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
        // Normalize variants: admin UI may send 0 (number) instead of [] when hasVariants is false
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
          throw new Error(
            'Products with variants must have at least one variant defined.'
          );
        }

        // Validate unique SKUs across variants
        if (data.hasVariants && data.variants && data.variants.length > 0) {
          const skus = data.variants
            .map((v: { sku?: string }) => v.sku)
            .filter(Boolean);
          const uniqueSkus = new Set(skus);
          if (skus.length !== uniqueSkus.size) {
            throw new Error('Each variant must have a unique SKU.');
          }
        }

        return data;
      },
    ],
  },
};
