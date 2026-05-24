import { useState } from 'react'
import { Button, Input, Modal } from '@/shared/ui'
import { useToast } from '@/shared/ui/toast'

interface ReferenceItem {
  id: number
  [key: string]: unknown
}

interface Column<T extends { id: number }> {
  key: keyof T
  label: string
}

interface ReferenceTableProps<T extends { id: number }> {
  title: string
  items: T[]
  columns: Column<T>[]
  nameField: keyof T
  namePlaceholder: string
  isLoading?: boolean
  onCreate: (value: string) => Promise<unknown>
  onUpdate: (id: number, value: string) => Promise<unknown>
  onDelete: (id: number) => Promise<unknown>
}

export function ReferenceTable<T extends ReferenceItem>({
                                                          title,
                                                          items,
                                                          columns,
                                                          nameField,
                                                          namePlaceholder,
                                                          isLoading,
                                                          onCreate,
                                                          onUpdate,
                                                          onDelete,
                                                        }: ReferenceTableProps<T>) {
  const toast = useToast()

  const [addOpen, setAddOpen] = useState(false)
  const [editItem, setEditItem] = useState<T | null>(null)
  const [deleteItem, setDeleteItem] = useState<T | null>(null)
  const [inputValue, setInputValue] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const handleCreate = async () => {
    if (!inputValue.trim()) return
    setIsSaving(true)
    try {
      await onCreate(inputValue.trim())
      toast.success(`${title.slice(0, -1)} добавлен`)
      setAddOpen(false)
      setInputValue('')
    } finally {
      setIsSaving(false)
    }
  }

  const handleUpdate = async () => {
    if (!editItem || !inputValue.trim()) return
    setIsSaving(true)
    try {
      await onUpdate(editItem.id, inputValue.trim())
      toast.success('Изменения сохранены')
      setEditItem(null)
      setInputValue('')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteItem) return
    setIsSaving(true)
    try {
      await onDelete(deleteItem.id)
      toast.success('Запись удалена')
      setDeleteItem(null)
    } finally {
      setIsSaving(false)
    }
  }

  const openEdit = (item: T) => {
    setEditItem(item)
    setInputValue(String(item[nameField]))
  }

  const openAdd = () => {
    setInputValue('')
    setAddOpen(true)
  }

  return (
      <div className="bg-white border-2 border-ink-800 shadow-hard">
        <div className="px-4 py-3 border-b-2 border-ink-200 flex items-center justify-between">
        <span className="font-mono text-xs text-ink-500 uppercase tracking-wider">
          {title}
        </span>
          <Button size="sm" variant="primary" onClick={openAdd}>
            + Добавить
          </Button>
        </div>

        {isLoading ? (
            <div className="flex justify-center p-8">
              <div className="w-5 h-5 border-2 border-ink-800 border-t-transparent rounded-full animate-spin" />
            </div>
        ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-ink-400">
              <span className="font-mono text-3xl mb-2">—</span>
              <p className="font-sans text-sm">Список пуст</p>
            </div>
        ) : (
            <table className="w-full border-collapse">
              <thead>
              <tr className="bg-ink-100">
                {columns.map((col) => (
                    <th
                        key={String(col.key)}
                        className="px-4 py-2 text-left font-mono text-xs text-ink-500 uppercase tracking-wider"
                    >
                      {col.label}
                    </th>
                ))}
                <th className="px-4 py-2 w-24" />
              </tr>
              </thead>
              <tbody>
              {items.map((item, idx) => (
                  <tr
                      key={item.id}
                      className={`border-b border-ink-100 hover:bg-amber-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-ink-50/30'}`}
                  >
                    {columns.map((col) => (
                        <td key={String(col.key)} className="px-4 py-2.5 font-sans text-sm text-ink-800">
                          {String(item[col.key])}
                        </td>
                    ))}
                    <td className="px-4 py-2.5">
                      <div className="flex gap-2">
                        <button
                            onClick={() => openEdit(item)}
                            className="font-mono text-xs text-ink-500 hover:text-ink-900 underline underline-offset-2"
                        >
                          Изм.
                        </button>
                        <button
                            onClick={() => setDeleteItem(item)}
                            className="font-mono text-xs text-rust-500 hover:text-rust-600 underline underline-offset-2"
                        >
                          Удал.
                        </button>
                      </div>
                    </td>
                  </tr>
              ))}
              </tbody>
            </table>
        )}

        {/* Add modal */}
        <Modal open={addOpen} onClose={() => setAddOpen(false)} title={`Добавить — ${title}`}>
          <div className="flex flex-col gap-4">
            <Input
                label="Название"
                placeholder={namePlaceholder}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                autoFocus
            />
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setAddOpen(false)}>Отмена</Button>
              <Button loading={isSaving} onClick={handleCreate}>Добавить</Button>
            </div>
          </div>
        </Modal>

        {/* Edit modal */}
        <Modal open={Boolean(editItem)} onClose={() => setEditItem(null)} title="Редактировать">
          <div className="flex flex-col gap-4">
            <Input
                label="Название"
                placeholder={namePlaceholder}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
                autoFocus
            />
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setEditItem(null)}>Отмена</Button>
              <Button loading={isSaving} onClick={handleUpdate}>Сохранить</Button>
            </div>
          </div>
        </Modal>

        {/* Delete confirm modal */}
        <Modal open={Boolean(deleteItem)} onClose={() => setDeleteItem(null)} title="Удалить запись">
          <p className="font-sans text-sm text-ink-700 mb-6">
            Удалить <strong>{deleteItem ? String(deleteItem[nameField]) : ''}</strong>? Действие нельзя отменить.
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setDeleteItem(null)}>Отмена</Button>
            <Button variant="danger" loading={isSaving} onClick={handleDelete}>Удалить</Button>
          </div>
        </Modal>
      </div>
  )
}