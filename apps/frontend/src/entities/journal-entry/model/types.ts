export interface JournalEntry {
  id: number
  workDate: string
  workType: { id: number; name: string }
  volume: number
  unit: { id: number; name: string }
  foreman: { id: number; fullName: string }
  notes: string | null
  createdBy: { id: number; fullName: string }
  createdAt: string
  updatedAt: string
}

export interface JournalEntryFilters {
  dateFrom?: string
  dateTo?: string
  workTypeId?: number
  foremanId?: number
  page?: number
  limit?: number
  sortBy?: 'workDate' | 'createdAt'
  sortOrder?: 'ASC' | 'DESC'
}

export interface CreateJournalEntryDto {
  workDate: string
  workTypeId: number
  volume: number
  unitId: number
  foremanId: number
  notes?: string
}

export type UpdateJournalEntryDto = Partial<CreateJournalEntryDto>
