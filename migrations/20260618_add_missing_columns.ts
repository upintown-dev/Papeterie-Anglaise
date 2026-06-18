import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "products"
      ADD COLUMN IF NOT EXISTS "seo_meta_title" varchar,
      ADD COLUMN IF NOT EXISTS "seo_meta_description" varchar,
      ADD COLUMN IF NOT EXISTS "seo_og_image_id" integer;

    ALTER TABLE "categories"
      ADD COLUMN IF NOT EXISTS "order" numeric DEFAULT 100;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "products"
      DROP COLUMN IF EXISTS "seo_meta_title",
      DROP COLUMN IF EXISTS "seo_meta_description",
      DROP COLUMN IF EXISTS "seo_og_image_id";

    ALTER TABLE "categories"
      DROP COLUMN IF EXISTS "order";
  `)
}
