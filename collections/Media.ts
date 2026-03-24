import type { CollectionConfig } from 'payload';

export const Media: CollectionConfig = {
  slug: 'media',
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
    beforeChange: [
      ({ data }) => {
        if (!data.alt && data.filename) {
          data.alt = (data.filename as string)
            .replace(/\.[^/.]+$/, '')
            .replace(/[-_]/g, ' ');
        }
        return data;
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: {
        description:
          "Texte alternatif pour l'accessibilité. Généré automatiquement depuis le nom de fichier si laissé vide.",
      },
    },
  ],
  upload: {
    staticDir: 'media',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 300,
        position: 'centre',
      },
      {
        name: 'card',
        width: 768,
        height: 1024,
        position: 'centre',
      },
      {
        name: 'tablet',
        width: 1024,
        height: undefined,
        position: 'centre',
      },
    ],
    adminThumbnail: 'thumbnail',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    focalPoint: true,
    formatOptions: {
      format: 'webp',
      options: {
        quality: 80,
      },
    },
  },
};
