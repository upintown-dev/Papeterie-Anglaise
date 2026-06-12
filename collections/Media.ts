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
    afterRead: [
      ({ doc }) => {
        const toStaticPath = (url: unknown): string | null => {
          if (typeof url !== 'string' || !url) return null;
          const match = url.match(/\/api\/media\/file\/(.+)$/);
          return match ? `/media/${match[1]}` : null;
        };

        if (doc.url) {
          const rewritten = toStaticPath(doc.url);
          if (rewritten) doc.url = rewritten;
        }
        if (doc.thumbnailURL) {
          const rewritten = toStaticPath(doc.thumbnailURL);
          if (rewritten) doc.thumbnailURL = rewritten;
        }
        if (doc.sizes && typeof doc.sizes === 'object') {
          for (const size of Object.values(
            doc.sizes as Record<string, { url?: string }>
          )) {
            if (size?.url) {
              const rewritten = toStaticPath(size.url);
              if (rewritten) size.url = rewritten;
            }
          }
        }
        return doc;
      },
    ],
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
    staticDir: 'public/media',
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
