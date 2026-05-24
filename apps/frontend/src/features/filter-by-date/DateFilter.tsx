import { Input } from '@/shared/ui'
import { Button } from '@/shared/ui'

interface DateFilterProps {
  dateFrom: string
  dateTo: string
  onDateFromChange: (value: string) => void
  onDateToChange: (value: string) => void
  onReset: () => void
}

export function DateFilter({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onReset,
}: DateFilterProps) {
  const hasFilter = dateFrom || dateTo

  return (
    <div className="flex flex-wrap items-end gap-3">
      <Input
        label="Дата с"
        type="date"
        value={dateFrom}
        onChange={(e) => onDateFromChange(e.target.value)}
        className="w-40"
      />
      <Input
        label="Дата по"
        type="date"
        value={dateTo}
        onChange={(e) => onDateToChange(e.target.value)}
        className="w-40"
      />
      {hasFilter && (
        <Button variant="ghost" size="sm" onClick={onReset}>
          Сбросить
        </Button>
      )}
    </div>
  )
}
