import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'
import { User } from './user.entity'
import { WorkType } from './work-type.entity'
import { Unit } from './unit.entity'
import { Foreman } from './foreman.entity'

const numericTransformer = {
  to: (value: number) => value,
  from: (value: string) => parseFloat(value),
}

@Entity('journal_entries')
export class JournalEntry {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'work_date', type: 'date' })
  workDate: string

  @ManyToOne(() => WorkType, (wt) => wt.journalEntries, { nullable: false })
  @JoinColumn({ name: 'work_type_id' })
  workType: WorkType

  @Column({ name: 'work_type_id' })
  workTypeId: number

  @Column({
    type: 'numeric',
    precision: 10,
    scale: 2,
    transformer: numericTransformer,
  })
  volume: number

  @ManyToOne(() => Unit, (u) => u.journalEntries, { nullable: false })
  @JoinColumn({ name: 'unit_id' })
  unit: Unit

  @Column({ name: 'unit_id' })
  unitId: number

  @ManyToOne(() => Foreman, (f) => f.journalEntries, { nullable: false })
  @JoinColumn({ name: 'foreman_id' })
  foreman: Foreman

  @Column({ name: 'foreman_id' })
  foremanId: number

  @Column({ type: 'text', nullable: true })
  notes: string | null

  @ManyToOne(() => User, (u) => u.journalEntries, { nullable: false })
  @JoinColumn({ name: 'created_by_id' })
  createdBy: User

  @Column({ name: 'created_by_id' })
  createdById: number

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date | null
}
