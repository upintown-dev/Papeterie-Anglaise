import type { CollectionConfig } from 'payload';
import { isStaff } from '../lib/access';

const readOnly = { readOnly: true } as const;

/** Contact form submissions — created by /api/contact only. */
export const Messages: CollectionConfig = {
  slug: 'messages',
  labels: { singular: 'Message', plural: 'Messages reçus' },
  defaultSort: '-createdAt',
  admin: {
    useAsTitle: 'name',
    group: 'Ma boutique',
    hideAPIURL: true,
    defaultColumns: ['name', 'projectType', 'createdAt', 'handled'],
    description:
      'Les demandes envoyées depuis la page Contact du site. Elles sont effacées après 12 mois.',
  },
  access: {
    read: isStaff,
    create: () => false,
    update: isStaff,
    delete: isStaff,
  },
  fields: [
    {
      name: 'reply',
      type: 'ui',
      admin: { components: { Field: '@/components/admin/ReplyButton' } },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', label: 'Nom', admin: readOnly },
        {
          name: 'projectType',
          type: 'text',
          label: 'Type de projet',
          admin: readOnly,
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'text', label: 'E-mail', admin: readOnly },
        { name: 'phone', type: 'text', label: 'Téléphone', admin: readOnly },
      ],
    },
    { name: 'message', type: 'textarea', label: 'Message', admin: readOnly },
    {
      name: 'handled',
      type: 'checkbox',
      label: "J'ai répondu à ce message",
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
};
