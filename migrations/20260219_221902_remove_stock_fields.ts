/* eslint-disable @typescript-eslint/no-unused-vars */
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  /*
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'client');
...
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
*/
}

export async function down({
  db,
  payload,
  req,
}: MigrateDownArgs): Promise<void> {
  /*
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
...
  DROP TYPE "public"."enum_users_role";`)
*/
}
