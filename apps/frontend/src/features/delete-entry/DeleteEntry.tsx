import { useState } from 'react'
import { useDeleteJournalEntryMutation } from '@/entities/journal-entry'
import { Button, Modal } from '@/shared/ui'

interface DeleteEntryProps {
  id: number
  label?: string
}

export function DeleteEntry({ id, label = 'Удалить' }: DeleteEntryProps) {
  const [open, setOpen] = useState(false)
  const [deleteEntry, { isLoading }] = useDeleteJournalEntryMutation()

  const handleConfirm = async () => {
    await deleteEntry(id)
    setOpen(false)
  }

  return (
    <>
      <Button variant="danger" size="sm" onClick={() => setOpen(true)}>
        {label}
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Удалить запись">
        <p className="font-sans text-sm text-ink-700 mb-6">
          Вы уверены, что хотите удалить эту запись? Действие нельзя отменить.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Отмена
          </Button>
          <Button variant="danger" loading={isLoading} onClick={handleConfirm}>
            Удалить
          </Button>
        </div>
      </Modal>
    </>
  )
}
