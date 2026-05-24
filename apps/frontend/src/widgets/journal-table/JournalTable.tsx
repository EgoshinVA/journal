import { useState } from 'react'
import { useGetJournalEntriesQuery, JournalEntry, JournalEntryFilters } from '@/entities/journal-entry'
import { useDeleteJournalEntryMutation } from '@/entities/journal-entry'
import { Badge, Button, Modal } from '@/shared/ui'
import { useToast } from '@/shared/ui/toast'
import { formatDate } from '@/shared/lib'

type SortField = 'workDate' | 'createdAt'
type SortOrder = 'ASC' | 'DESC'

interface JournalTableProps {
  filters: Pick<JournalEntryFilters, 'dateFrom' | 'dateTo'>
  onEdit: (entry: JournalEntry) => void
  currentUserId?: number
  isAdmin?: boolean
}

function SortIcon({ active, order }: { active: boolean; order: SortOrder }) {
  if (!active) return <span className="text-ink-300 ml-1">↕</span>
  return <span className="text-amber-400 ml-1">{order === 'ASC' ? '↑' : '↓'}</span>
}

function DeleteButton({ id }: { id: number }) {
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [deleteEntry, { isLoading }] = useDeleteJournalEntryMutation()

  const handleConfirm = async () => {
    await deleteEntry(id).unwrap()
    toast.success('Запись удалена')
    setOpen(false)
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="font-mono text-xs text-rust-500 hover:text-rust-600 underline underline-offset-2 transition-colors"
      >
        Удал.
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Удалить запись">
        <p className="font-sans text-sm text-ink-700 mb-6">
          Вы уверены? Действие нельзя отменить.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setOpen(false)}>Отмена</Button>
          <Button variant="danger" loading={isLoading} onClick={handleConfirm}>Удалить</Button>
        </div>
      </Modal>
    </>
  )
}

export function JournalTable({ filters, onEdit, currentUserId, isAdmin }: JournalTableProps) {
  const [sortBy, setSortBy] = useState<SortField>('workDate')
  const [sortOrder, setSortOrder] = useState<SortOrder>('DESC')
  const [page, setPage] = useState(1)
  const limit = 20

  const { data, isLoading, isFetching } = useGetJournalEntriesQuery({
    ...filters,
    sortBy,
    sortOrder,
    page,
    limit,
  })

  const handleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === 'ASC' ? 'DESC' : 'ASC'))
    } else {
      setSortBy(field)
      setSortOrder('DESC')
    }
    setPage(1)
  }

  const canModify = (entry: JournalEntry) =>
    isAdmin || entry.createdBy.id === currentUserId

  const totalPages = data ? Math.ceil(data.total / limit) : 1

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-40">
        <div className="w-6 h-6 border-2 border-ink-800 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!data?.data.length) {
    return (
      <div className="flex flex-col items-center justify-center h-40 text-ink-400">
        <span className="font-mono text-4xl mb-3">—</span>
        <p className="font-sans text-sm">Записей не найдено</p>
      </div>
    )
  }

  return (
    <div className={isFetching ? 'opacity-60 pointer-events-none transition-opacity' : 'transition-opacity'}>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-ink-800 text-amber-300">
              <th
                className="px-4 py-3 text-left font-mono text-xs uppercase tracking-wider cursor-pointer hover:bg-ink-700 transition-colors select-none"
                onClick={() => handleSort('workDate')}
              >
                Дата <SortIcon active={sortBy === 'workDate'} order={sortOrder} />
              </th>
              <th className="px-4 py-3 text-left font-mono text-xs uppercase tracking-wider">
                Вид работ
              </th>
              <th className="px-4 py-3 text-left font-mono text-xs uppercase tracking-wider">
                Объём
              </th>
              <th className="px-4 py-3 text-left font-mono text-xs uppercase tracking-wider">
                Бригадир
              </th>
              <th className="px-4 py-3 text-left font-mono text-xs uppercase tracking-wider">
                Примечание
              </th>
              <th
                className="px-4 py-3 text-left font-mono text-xs uppercase tracking-wider cursor-pointer hover:bg-ink-700 transition-colors select-none"
                onClick={() => handleSort('createdAt')}
              >
                Добавил <SortIcon active={sortBy === 'createdAt'} order={sortOrder} />
              </th>
              <th className="px-4 py-3 w-24" />
            </tr>
          </thead>
          <tbody>
            {data.data.map((entry, idx) => (
              <tr
                key={entry.id}
                className={`border-b border-ink-100 hover:bg-amber-50 transition-colors ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-ink-50/40'
                }`}
              >
                <td className="px-4 py-3 font-mono text-sm text-ink-700 whitespace-nowrap">
                  {formatDate(entry.workDate)}
                </td>
                <td className="px-4 py-3 font-sans text-sm text-ink-900 font-medium">
                  {entry.workType.name}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <Badge variant="amber">
                    {entry.volume} {entry.unit.name}
                  </Badge>
                </td>
                <td className="px-4 py-3 font-sans text-sm text-ink-800">
                  {entry.foreman.fullName}
                </td>
                <td className="px-4 py-3 font-sans text-sm text-ink-500 max-w-xs truncate">
                  {entry.notes ?? '—'}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-ink-400 whitespace-nowrap">
                  {entry.createdBy.fullName}
                  <br />
                  <span className="text-ink-300">{formatDate(entry.createdAt)}</span>
                </td>
                <td className="px-4 py-3">
                  {canModify(entry) && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => onEdit(entry)}
                        className="font-mono text-xs text-ink-500 hover:text-ink-900 underline underline-offset-2 transition-colors"
                      >
                        Изм.
                      </button>
                      <DeleteButton id={entry.id} />
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-ink-100">
          <span className="font-mono text-xs text-ink-400">
            {data.total} записей · стр. {page} из {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="font-mono text-xs px-3 py-1.5 border-2 border-ink-800 disabled:opacity-30 hover:bg-ink-100 transition-colors"
            >
              ← Пред.
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="font-mono text-xs px-3 py-1.5 border-2 border-ink-800 disabled:opacity-30 hover:bg-ink-100 transition-colors"
            >
              След. →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
