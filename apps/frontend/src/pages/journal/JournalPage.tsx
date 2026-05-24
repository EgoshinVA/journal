import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { JournalTable } from '@/widgets/journal-table/JournalTable'
import { JournalForm } from '@/widgets/journal-form/JournalForm'
import { DateFilter } from '@/features/filter-by-date/DateFilter'
import { JournalEntry } from '@/entities/journal-entry'
import { Button, Modal } from '@/shared/ui'
import { useAppSelector } from '@/app/store/hooks'
import { useLogoutMutation } from '@/entities/auth'

export function JournalPage() {
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.auth.user)
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation()

  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editEntry, setEditEntry] = useState<JournalEntry | undefined>(undefined)

  const handleAdd = () => {
    setEditEntry(undefined)
    setFormOpen(true)
  }

  const handleEdit = (entry: JournalEntry) => {
    setEditEntry(entry)
    setFormOpen(true)
  }

  const handleFormClose = () => {
    setFormOpen(false)
    setEditEntry(undefined)
  }

  return (
    <div className="min-h-screen bg-ink-50">
      <header className="border-b-2 border-ink-800 bg-ink-900">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-mono text-lg font-medium text-amber-300 tracking-wider uppercase">
              Журнал работ
            </h1>
            <p className="font-mono text-xs text-ink-400 mt-0.5">Строительно-монтажные работы</p>
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <span className="font-mono text-xs text-ink-400 hidden sm:block">
                {user.fullName}
                <span className="ml-2 text-amber-600 uppercase">[{user.role}]</span>
              </span>
            )}
            {user?.role === 'admin' && (
              <Button variant="ghost" size="sm" onClick={() => navigate('/references')} className="text-ink-400 hover:text-amber-300">
                Справочники
              </Button>
            )}
            <Button variant="secondary" size="sm" onClick={handleAdd}>
              + Новая запись
            </Button>
            <Button variant="ghost" size="sm" loading={isLoggingOut} onClick={() => logout()} className="text-ink-400 hover:text-ink-50">
              Выйти
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6 p-4 bg-white border-2 border-ink-200">
          <p className="font-mono text-xs text-ink-500 uppercase tracking-wider mb-3">
            Фильтр по дате
          </p>
          <DateFilter
            dateFrom={dateFrom}
            dateTo={dateTo}
            onDateFromChange={setDateFrom}
            onDateToChange={setDateTo}
            onReset={() => { setDateFrom(''); setDateTo('') }}
          />
        </div>

        <div className="bg-white border-2 border-ink-800 shadow-hard">
          <div className="px-4 py-3 border-b-2 border-ink-200 flex items-center justify-between">
            <span className="font-mono text-xs text-ink-500 uppercase tracking-wider">
              Записи журнала
            </span>
            {(dateFrom || dateTo) && (
              <span className="font-mono text-xs text-amber-600">
                {dateFrom && `с ${dateFrom}`} {dateTo && `по ${dateTo}`}
              </span>
            )}
          </div>
          <JournalTable
            filters={{ dateFrom: dateFrom || undefined, dateTo: dateTo || undefined }}
            onEdit={handleEdit}
            currentUserId={user?.id}
            isAdmin={user?.role === 'admin'}
          />
        </div>
      </main>

      <Modal
        open={formOpen}
        onClose={handleFormClose}
        title={editEntry ? 'Редактировать запись' : 'Новая запись'}
      >
        <JournalForm
          entry={editEntry}
          onSuccess={handleFormClose}
          onCancel={handleFormClose}
        />
      </Modal>
    </div>
  )
}
