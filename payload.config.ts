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
    },
    meta: {
      titleSuffix: process.env.NODE_ENV === 'production' ? '— Papeterie Anglaise' : '— Papeterie Anglaise (dev)',
    },
    theme: 'light',
  },
  collections: [Users, Products, Categories, Media],
  editor: lexicalEditor({}),
  secret: payloadSecret,
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  i18n: {
    supportedLanguages: { fr },
    fallbackLanguage: 'fr',
  },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  sharp,
});
