import type { CollectionConfig } from 'payload';
import { APIError } from 'payload';
import { adminOnlyField, isStaff } from '../lib/access';
import { revalidateCatalogue } from '../lib/revalidate';
import { uniqueSlug } from '../lib/slug';

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Catégorie', plural: 'Catégories' },
  orderable: true,
  admin: {
    useAsTitle: 'name',
    group: 'Mon catalogue',
    hideAPIURL: true,
    defaultColumns: ['name', 'image'],
    description:
      'Faites glisser les lignes pour changer l’ordre dans le menu. Une catégorie sans produit publié n’apparaît pas sur le site.',
  },
  access: {
    read: () => true,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    afterChange: [() => revalidateCatalogue()],
    afterDelete: [() => revalidateCatalogue()],
    beforeValidate: [
      async ({ data, originalDoc, req }) => {
        const name = data?.name ?? originalDoc?.name;
        if (data && !(data.slug ?? originalDoc?.slug) && name) {
          data.slug = await uniqueSlug(req.payload, name, {
            collection: 'categories',
            id: originalDoc?.id,
          });
        }
        return data;
      },
    ],
    beforeDelete: [
      async ({ req, id }) => {
        const { totalDocs } = await req.payload.count({
          collection: 'products',
          where: { category: { equals: id } },
          trash: true,
        });
        if (totalDocs > 0) {
          throw new APIError(
            `Cette catégorie contient encore ${totalDocs} produit(s), corbeille comprise. Changez d'abord leur catégorie.`,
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
      label: 'Nom de la catégorie',
      required: true,
      admin: { placeholder: 'Ex. : Stylos & Écriture' },
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Photo',
      relationTo: 'media',
      admin: { description: 'Affichée dans le menu « Nos produits » du site.' },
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
  ],
};
