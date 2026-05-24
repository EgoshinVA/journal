import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { JournalEntry } from './journal-entry.entity'

@Entity('foremen')
export class Foreman {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'full_name', length: 255 })
  fullName: string

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @OneToMany(() => JournalEntry, (entry) => entry.foreman)
  journalEntries: JournalEntry[]
}
