import type { CollectionConfig } from 'payload';
import { APIError } from 'payload';
import { isStaff } from '../lib/access';
import { prepareUpload } from '../lib/upload-image';

const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 Mo : photos d'iPhone récents

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Photo', plural: 'Photos' },
  admin: {
    group: 'Mon catalogue',
    hideAPIURL: true,
    description:
      'Toutes les photos du site. Vous pouvez aussi les ajouter directement depuis un produit.',
  },
  access: {
    read: () => true,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    beforeOperation: [
      async ({ operation, req }) => {
        if ((operation === 'create' || operation === 'update') && req.file) {
          if (req.file.size > MAX_FILE_SIZE) {
            const sizeMo = (req.file.size / 1024 / 1024).toFixed(1);
            throw new APIError(
              `Fichier trop volumineux (${sizeMo} Mo). La taille maximale autorisée est de 25 Mo.`,
              400,
              undefined,
              true
            );
          }
          try {
            req.file = await prepareUpload(req.file);
          } catch (error) {
            req.payload.logger.error({ err: error }, 'image conversion failed');
            throw new APIError(
              "Cette photo n'a pas pu être lue. Essayez de l'enregistrer en JPEG.",
              400,
              undefined,
              true
            );
          }
        }
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Description de la photo',
      admin: {
        description:
          'Facultatif. Lue aux personnes malvoyantes ; le nom du produit est utilisé si ce champ est vide.',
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
    mimeTypes: [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/avif',
      'image/heic',
      'image/heif',
    ],
    focalPoint: true,
    formatOptions: {
      format: 'webp',
      options: {
        quality: 80,
      },
    },
  },
};
