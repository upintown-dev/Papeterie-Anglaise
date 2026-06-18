export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { Pool } = await import('pg')
    const pool = new Pool({ connectionString: process.env.DATABASE_URI })
    try {
      await pool.query(`
        DO $$ BEGIN
          IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enum_products_status') THEN
            CREATE TYPE "public"."enum_products_status" AS ENUM('draft', 'published');
          END IF;
        END $$;

        ALTER TABLE products ADD COLUMN IF NOT EXISTS seo_meta_title varchar;
        ALTER TABLE products ADD COLUMN IF NOT EXISTS seo_meta_description varchar;
        ALTER TABLE products ADD COLUMN IF NOT EXISTS seo_og_image_id integer;
        ALTER TABLE products ADD COLUMN IF NOT EXISTS status "enum_products_status" DEFAULT 'draft';
        ALTER TABLE products ADD COLUMN IF NOT EXISTS featured boolean DEFAULT false;
        ALTER TABLE products ADD COLUMN IF NOT EXISTS has_variants boolean DEFAULT false;

        ALTER TABLE categories ADD COLUMN IF NOT EXISTS "order" numeric DEFAULT 100;
      `)
      const migrations = ['20260611_132614', '20260618_add_missing_columns']
      for (const name of migrations) {
        await pool.query(
          `INSERT INTO payload_migrations (name, batch, updated_at, created_at)
           SELECT $1, 1, NOW(), NOW()
           WHERE NOT EXISTS (SELECT 1 FROM payload_migrations WHERE name = $1)`,
          [name]
        )
      }
      console.log('[instrumentation] schema patch OK')
    } catch (e) {
      console.error('[instrumentation] schema patch failed:', (e as Error).message)
    } finally {
      await pool.end()
    }
  }
}
