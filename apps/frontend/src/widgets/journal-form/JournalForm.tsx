import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input, Select, Button } from '@/shared/ui'
import { useToast } from '@/shared/ui/toast'
import { useGetWorkTypesQuery } from '@/entities/work-type'
import { useGetUnitsQuery } from '@/entities/unit'
import { useGetForemenQuery } from '@/entities/foreman'
import {
  useCreateJournalEntryMutation,
  useUpdateJournalEntryMutation,
  JournalEntry,
} from '@/entities/journal-entry'

const schema = z.object({
  workDate: z.string().min(1, 'Укажите дату'),
  workTypeId: z.coerce.number().min(1, 'Выберите вид работ'),
  volume: z.coerce.number().positive('Объём должен быть больше 0'),
  unitId: z.coerce.number().min(1, 'Выберите единицу измерения'),
  foremanId: z.coerce.number().min(1, 'Выберите бригадира'),
  notes: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface JournalFormProps {
  entry?: JournalEntry
  onSuccess: () => void
  onCancel: () => void
}

export function JournalForm({ entry, onSuccess, onCancel }: JournalFormProps) {
  const isEdit = Boolean(entry)
  const toast = useToast()

  const { data: workTypes = [] } = useGetWorkTypesQuery()
  const { data: units = [] } = useGetUnitsQuery()
  const { data: foremen = [] } = useGetForemenQuery()

  const [createEntry, { isLoading: isCreating }] = useCreateJournalEntryMutation()
  const [updateEntry, { isLoading: isUpdating }] = useUpdateJournalEntryMutation()
  const isLoading = isCreating || isUpdating

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      workDate: '',
      workTypeId: 0,
      volume: 0,
      unitId: 0,
      foremanId: 0,
      notes: '',
    },
  })

  useEffect(() => {
    if (entry) {
      reset({
        workDate: entry.workDate,
        workTypeId: entry.workType.id,
        volume: entry.volume,
        unitId: entry.unit.id,
        foremanId: entry.foreman.id,
        notes: entry.notes ?? '',
      })
    } else {
      reset({ workDate: '', workTypeId: 0, volume: 0, unitId: 0, foremanId: 0, notes: '' })
    }
  }, [entry, reset])

  const onSubmit = async (values: FormValues) => {
    try {
      if (isEdit && entry) {
        await updateEntry({ id: entry.id, body: values }).unwrap()
        toast.success('Запись обновлена')
      } else {
        await createEntry(values).unwrap()
        toast.success('Запись добавлена')
      }
      onSuccess()
    } catch {
      // ошибки уже показаны через baseQuery toast
    }
  }

  const workTypeOptions = workTypes.map((wt) => ({ value: wt.id, label: wt.name }))
  const unitOptions = units.map((u) => ({ value: u.id, label: u.name }))
  const foremanOptions = foremen.map((f) => ({ value: f.id, label: f.fullName }))

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Дата выполнения"
        type="date"
        error={errors.workDate?.message}
        {...register('workDate')}
      />

      <Controller
        name="workTypeId"
        control={control}
        render={({ field }) => (
          <Select
            label="Вид работ"
            placeholder="— Выберите вид работ —"
            options={workTypeOptions}
            error={errors.workTypeId?.message}
            {...field}
            value={field.value || ''}
          />
        )}
      />

      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            label="Объём"
            type="number"
            step="0.01"
            min="0"
            error={errors.volume?.message}
            {...register('volume')}
          />
        </div>
        <div className="w-36">
          <Controller
            name="unitId"
            control={control}
            render={({ field }) => (
              <Select
                label="Ед. изм."
                placeholder="—"
                options={unitOptions}
                error={errors.unitId?.message}
                {...field}
                value={field.value || ''}
              />
            )}
          />
        </div>
      </div>

      <Controller
        name="foremanId"
        control={control}
        render={({ field }) => (
          <Select
            label="Бригадир"
            placeholder="— Выберите бригадира —"
            options={foremanOptions}
            error={errors.foremanId?.message}
            {...field}
            value={field.value || ''}
          />
        )}
      />

      <Input
        label="Примечание"
        placeholder="Необязательно"
        {...register('notes')}
      />

      <div className="flex gap-3 justify-end pt-2 border-t border-ink-200">
        <Button type="button" variant="ghost" onClick={onCancel}>Отмена</Button>
        <Button type="submit" variant="primary" loading={isLoading}>
          {isEdit ? 'Сохранить' : 'Добавить запись'}
        </Button>
      </div>
    </form>
  )
}
