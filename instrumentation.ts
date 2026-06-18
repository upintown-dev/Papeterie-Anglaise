export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { Pool } = await import('pg')
    const pool = new Pool({ connectionString: process.env.DATABASE_URI })
    try {
      await pool.query(`
        ALTER TABLE products ADD COLUMN IF NOT EXISTS seo_meta_title varchar;
        ALTER TABLE products ADD COLUMN IF NOT EXISTS seo_meta_description varchar;
        ALTER TABLE products ADD COLUMN IF NOT EXISTS seo_og_image_id integer;
        ALTER TABLE categories ADD COLUMN IF NOT EXISTS "order" numeric DEFAULT 100;
      `)
      console.log('[instrumentation] schema patch OK')
    } catch (e) {
      console.error('[instrumentation] schema patch failed:', (e as Error).message)
    } finally {
      await pool.end()
    }
  }
}
