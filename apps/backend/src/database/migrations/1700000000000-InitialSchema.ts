import { MigrationInterface, QueryRunner } from 'typeorm'

export class InitialSchema1700000000000 implements MigrationInterface {
  name = 'InitialSchema1700000000000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE "user_role_enum" AS ENUM ('admin', 'user')
    `)
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id"            SERIAL PRIMARY KEY,
        "email"         VARCHAR(255) NOT NULL UNIQUE,
        "password_hash" TEXT NOT NULL,
        "full_name"     VARCHAR(255) NOT NULL,
        "role"          "user_role_enum" NOT NULL DEFAULT 'user',
        "refresh_token" TEXT,
        "created_at"    TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updated_at"    TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "work_types" (
        "id"         SERIAL PRIMARY KEY,
        "name"       VARCHAR(255) NOT NULL UNIQUE,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "units" (
        "id"         SERIAL PRIMARY KEY,
        "name"       VARCHAR(50) NOT NULL UNIQUE,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "foremen" (
        "id"         SERIAL PRIMARY KEY,
        "full_name"  VARCHAR(255) NOT NULL,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "journal_entries" (
        "id"            SERIAL PRIMARY KEY,
        "work_date"     DATE NOT NULL,
        "work_type_id"  INTEGER NOT NULL REFERENCES "work_types"("id"),
        "volume"        NUMERIC(10,2) NOT NULL,
        "unit_id"       INTEGER NOT NULL REFERENCES "units"("id"),
        "foreman_id"    INTEGER NOT NULL REFERENCES "foremen"("id"),
        "notes"         TEXT,
        "created_by_id" INTEGER NOT NULL REFERENCES "users"("id"),
        "created_at"    TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updated_at"    TIMESTAMPTZ NOT NULL DEFAULT now(),
        "deleted_at"    TIMESTAMPTZ
      )
    `)

    await queryRunner.query(`CREATE INDEX "idx_journal_entries_work_date"   ON "journal_entries" ("work_date")`)
    await queryRunner.query(`CREATE INDEX "idx_journal_entries_work_type"   ON "journal_entries" ("work_type_id")`)
    await queryRunner.query(`CREATE INDEX "idx_journal_entries_foreman"     ON "journal_entries" ("foreman_id")`)
    await queryRunner.query(`CREATE INDEX "idx_journal_entries_created_by"  ON "journal_entries" ("created_by_id")`)
    await queryRunner.query(`CREATE INDEX "idx_journal_entries_deleted_at"  ON "journal_entries" ("deleted_at")`)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "journal_entries"`)
    await queryRunner.query(`DROP TABLE "foremen"`)
    await queryRunner.query(`DROP TABLE "units"`)
    await queryRunner.query(`DROP TABLE "work_types"`)
    await queryRunner.query(`DROP TABLE "users"`)
    await queryRunner.query(`DROP TYPE "user_role_enum"`)
  }
}
