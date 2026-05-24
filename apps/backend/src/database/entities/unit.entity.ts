import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { JournalEntry } from './journal-entry.entity'

@Entity('units')
export class Unit {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ unique: true, length: 50 })
  name: string

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @OneToMany(() => JournalEntry, (entry) => entry.unit)
  journalEntries: JournalEntry[]
}
