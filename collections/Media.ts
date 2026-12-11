import type { CollectionConfig } from 'payload';
import { APIError } from 'payload';

const MAX_FILE_SIZE = 8 * 1024 * 1024; // 8 Mo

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
    beforeOperation: [
      ({ operation, req }) => {
        if ((operation === 'create' || operation === 'update') && req.file) {
          if (req.file.size > MAX_FILE_SIZE) {
            const sizeMo = (req.file.size / 1024 / 1024).toFixed(1);
            throw new APIError(
              `Fichier trop volumineux (${sizeMo} Mo). La taille maximale autorisée est de 8 Mo.`,
              400,
              undefined,
              true
            );
          }
        }
      },
    ],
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
    // Outside public/: Next only serves public files present at build time, and
    // production mounts its persistent volume on /app/media.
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
