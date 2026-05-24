import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { JournalEntry } from '@/database/entities'
import { JournalEntriesController } from './journal-entries.controller'
import { JournalEntriesService } from './journal-entries.service'

@Module({
  imports: [TypeOrmModule.forFeature([JournalEntry])],
  controllers: [JournalEntriesController],
  providers: [JournalEntriesService],
})
export class JournalEntriesModule {}
