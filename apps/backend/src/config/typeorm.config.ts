import { DataSource, DataSourceOptions } from 'typeorm'
import * as dotenv from 'dotenv'
import { User } from '../database/entities/user.entity'
import { WorkType } from '../database/entities/work-type.entity'
import { Unit } from '../database/entities/unit.entity'
import { Foreman } from '../database/entities/foreman.entity'
import { JournalEntry } from '../database/entities/journal-entry.entity'

dotenv.config()

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST ?? 'localhost',
  port: Number(process.env.DATABASE_PORT ?? 5432),
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: [User, WorkType, Unit, Foreman, JournalEntry],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
}

const dataSource = new DataSource(dataSourceOptions)
export default dataSource
