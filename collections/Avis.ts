import type { CollectionConfig } from 'payload';
import { isStaff } from '../lib/access';
import { revalidate } from '../lib/revalidate';

export const Avis: CollectionConfig = {
  slug: 'avis',
  labels: { singular: 'Avis client', plural: 'Avis clients' },
  orderable: true,
  admin: {
    useAsTitle: 'name',
    group: 'Ma boutique',
    hideAPIURL: true,
    defaultColumns: ['name', 'text'],
    description:
      "Les avis affichés sur la page d'accueil (les 6 premiers). N'ajoutez que de vrais avis, avec l'accord du client.",
  },
  access: {
    read: () => true,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    afterChange: [() => revalidate('avis')],
    afterDelete: [() => revalidate('avis')],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Prénom du client',
      required: true,
      admin: { placeholder: 'Ex. : Marie D.' },
    },
    {
      name: 'text',
      type: 'textarea',
      label: 'Son avis',
      required: true,
      maxLength: 600,
    },
  ],
};
