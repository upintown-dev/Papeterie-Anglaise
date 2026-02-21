import type { CollectionConfig } from 'payload';
import { revalidateCategories } from '../lib/revalidate';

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
        // Check if any products are using this category
        const products = await req.payload.find({
          collection: 'products',
          where: {
            category: {
              equals: id,
            },
          },
          limit: 1,
        });

        if (products.docs.length > 0) {
          throw new Error(
            'Cannot delete this category because it has products attached to it. Please reassign or delete the products first.'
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
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
  ],
};
