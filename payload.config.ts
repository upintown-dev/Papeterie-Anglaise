import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { resendAdapter } from '@payloadcms/email-resend';
import { fr } from '@payloadcms/translations/languages/fr';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

import { Users } from './collections/Users';
import { Products } from './collections/Products';
import { Categories } from './collections/Categories';
import { Media } from './collections/Media';
import { Messages } from './collections/Messages';
import { Avis } from './collections/Avis';
import { Boutique } from './globals/Boutique';
import { migrations } from './migrations';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const payloadSecret = process.env.PAYLOAD_SECRET;
if (!payloadSecret) {
  throw new Error(
    'FATAL ERROR: PAYLOAD_SECRET environment variable is missing.'
  );
}

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL,
  logger: {
    options: {
      level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    },
  },
  hooks: {
    afterError: [
      ({ error, req, collection }) => {
        const context = collection
          ? `collection:${collection.slug}`
          : 'payload';
        console.error(
          `[PayloadCMS] ${req?.method ?? ''} ${req?.url ?? ''} (${context})`,
          { message: error.message, stack: error.stack }
        );
      },
    ],
  },
  email: resendAdapter({
    defaultFromAddress: 'noreply@papeterieanglaise.be',
    defaultFromName: 'Papeterie Anglaise',
    apiKey: process.env.RESEND_API_KEY || '',
  }),
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      graphics: {
        Logo: '@/components/admin/Logo',
        Icon: '@/components/admin/Icon',
      },
      views: {
        dashboard: { Component: '@/components/admin/Dashboard' },
      },
    },
    meta: {
      titleSuffix:
        process.env.NODE_ENV === 'production'
          ? '— Papeterie Anglaise'
          : '— Papeterie Anglaise (dev)',
    },
    theme: 'light',
    avatar: 'default',
    dateFormat: "d MMMM yyyy 'à' HH:mm",
  },
  collections: [Products, Categories, Media, Messages, Avis, Users],
  globals: [Boutique],
  editor: lexicalEditor({}),
  secret: payloadSecret,
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
    // Apply pending migrations when the production server starts
    prodMigrations: migrations,
  }),
  i18n: {
    supportedLanguages: { fr },
    fallbackLanguage: 'fr',
    translations: {
      fr: {
        general: {
          createNew: 'Ajouter',
          createNewLabel: 'Ajouter : {{label}}',
          addNewLabel: 'Ajouter {{label}}',
          addLabel: 'Ajouter {{label}}',
          creatingNewLabel: 'Nouveau : {{label}}',
          untitled: 'Nouveau',
        },
        fields: {
          addLabel: 'Ajouter {{label}}',
          chooseFromExisting: 'Choisir une photo déjà envoyée',
        },
        version: {
          publish: 'Publier sur le site',
          publishChanges: 'Publier sur le site',
          saveDraft: 'Garder en brouillon',
          unpublish: 'Retirer du site',
        },
      },
    },
  },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  sharp,
});
