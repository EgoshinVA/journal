import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { JournalEntry } from './journal-entry.entity'

@Entity('work_types')
export class WorkType {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ unique: true, length: 255 })
  name: string

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @OneToMany(() => JournalEntry, (entry) => entry.workType)
  journalEntries: JournalEntry[]
}
