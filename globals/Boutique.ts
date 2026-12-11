import type { GlobalConfig } from 'payload';
import { isStaff } from '../lib/access';
import { HORAIRES_PAR_DEFAUT, validerHoraires } from '../lib/horaires';
import { revalidate } from '../lib/revalidate';

export const Boutique: GlobalConfig = {
  slug: 'boutique',
  label: 'Horaires et congés',
  admin: {
    group: 'Ma boutique',
    hideAPIURL: true,
    description:
      'Ces informations se mettent à jour partout sur le site dès que vous enregistrez.',
  },
  access: { read: () => true, update: isStaff },
  hooks: { afterChange: [() => revalidate('boutique')] },
  fields: [
    {
      name: 'fermetures',
      type: 'array',
      label: 'Congés et fermetures exceptionnelles',
      labels: { singular: 'une fermeture', plural: 'fermetures' },
      admin: {
        description:
          'Un bandeau prévient les visiteurs 14 jours avant, puis disparaît tout seul à la fin.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'du',
              type: 'date',
              label: 'Fermé du',
              required: true,
              admin: {
                width: '50%',
                date: {
                  pickerAppearance: 'dayOnly',
                  displayFormat: 'd MMMM yyyy',
                },
              },
            },
            {
              name: 'au',
              type: 'date',
              label: 'Au (dernier jour fermé)',
              required: true,
              validate: (value, { siblingData }) => {
                const { du } = siblingData as { du?: string };
                if (!value) return 'Indiquez le dernier jour de fermeture.';
                return (
                  !du ||
                  new Date(value) >= new Date(du) ||
                  'La fin doit être après le début.'
                );
              },
              admin: {
                width: '50%',
                date: {
                  pickerAppearance: 'dayOnly',
                  displayFormat: 'd MMMM yyyy',
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: 'annonce',
      type: 'text',
      label: 'Annonce en haut du site',
      maxLength: 140,
      admin: {
        placeholder: 'Ex. : Ouverture exceptionnelle dimanche 20 décembre',
        description: "Facultatif. Videz ce champ pour retirer l'annonce.",
      },
    },
    {
      name: 'horaires',
      type: 'json',
      label: "Horaires d'ouverture",
      defaultValue: HORAIRES_PAR_DEFAUT,
      validate: (value) => validerHoraires(value),
      admin: { components: { Field: '@/components/admin/HorairesField' } },
    },
    {
      name: 'telephone',
      type: 'text',
      label: 'Téléphone',
      defaultValue: '+32 2 512 18 71',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'googleNote',
          type: 'number',
          label: 'Note Google (sur 5)',
          defaultValue: 4.5,
          min: 0,
          max: 5,
          admin: { width: '50%', step: 0.1 },
        },
        {
          name: 'googleAvis',
          type: 'number',
          label: "Nombre d'avis Google",
          defaultValue: 49,
          min: 0,
          admin: { width: '50%', step: 1 },
        },
      ],
    },
  ],
};
