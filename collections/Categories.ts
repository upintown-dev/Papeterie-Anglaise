import type { CollectionConfig } from 'payload';
import { APIError } from 'payload';
import { revalidateCategories } from '../lib/revalidate';

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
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
  hooks: {
    afterChange: [() => revalidateCategories()],
    afterDelete: [() => revalidateCategories()],
    beforeDelete: [
      async ({ req, id }) => {
        const products = await req.payload.find({
          collection: 'products',
          where: { category: { equals: id } },
          limit: 1,
        });

        if (products.docs.length > 0) {
          throw new APIError(
            'Impossible de supprimer cette catégorie : des produits y sont attachés. Réassignez ou supprimez ces produits en premier.',
            400,
            undefined,
            true
          );
        }
      },
    ],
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
          'URL de la catégorie — généré automatiquement à la création. À mettre à jour manuellement si vous renommez la catégorie.',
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
      name: 'order',
      type: 'number',
      label: "Ordre d'affichage",
      defaultValue: 100,
      admin: {
        position: 'sidebar',
        description:
          "Détermine l'ordre dans les filtres et la navigation (1 = premier). Par défaut : 100.",
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Image affichée dans le menu de navigation lors du survol de cette catégorie.',
      },
    },
  ],
};
