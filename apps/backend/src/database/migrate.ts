import 'reflect-metadata'
import * as dotenv from 'dotenv'
import { DataSource } from 'typeorm'
import { dataSourceOptions } from '../config/typeorm.config'

dotenv.config()

async function runMigrations(): Promise<void> {
  const dataSource = new DataSource({
    ...dataSourceOptions,
    // В dist уже скомпилированные js-файлы
    migrations: ['dist/database/migrations/*.js'],
  })

  await dataSource.initialize()
  console.log('🔌 Connected to database')

  const pending = await dataSource.showMigrations()
  if (pending) {
    await dataSource.runMigrations({ transaction: 'each' })
    console.log('✅ Migrations applied')
  } else {
    console.log('⏭  No pending migrations')
  }

  await dataSource.destroy()
}

runMigrations().catch((err) => {
  console.error('❌ Migration failed:', err)
  process.exit(1)
})
