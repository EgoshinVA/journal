import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import appConfig from './config/app.config'
import {
  Foreman,
  JournalEntry,
  Unit,
  User,
  WorkType,
} from './database/entities'
import { AuthModule } from './modules/auth/auth.module'
import { ForemenModule } from './modules/foremen/foremen.module'
import { JournalEntriesModule } from './modules/journal-entries/journal-entries.module'
import { UnitsModule } from './modules/units/units.module'
import { UsersModule } from './modules/users/users.module'
import { WorkTypesModule } from './modules/work-types/work-types.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('database.host'),
        port: config.get<number>('database.port'),
        username: config.get<string>('database.username'),
        password: config.get<string>('database.password'),
        database: config.get<string>('database.name'),
        entities: [User, WorkType, Unit, Foreman, JournalEntry],
        migrations: ['dist/database/migrations/*.js'],
        synchronize: false,
        logging: config.get<string>('nodeEnv') === 'development',
      }),
    }),

    AuthModule,
    UsersModule,
    WorkTypesModule,
    UnitsModule,
    ForemenModule,
    JournalEntriesModule,
  ],
})
export class AppModule {}
