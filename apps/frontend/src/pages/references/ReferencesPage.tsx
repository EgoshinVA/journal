import { useNavigate } from 'react-router-dom'
import {
  useGetWorkTypesQuery,
  useCreateWorkTypeMutation,
  useUpdateWorkTypeMutation,
  useDeleteWorkTypeMutation,
  WorkType,
} from '@/entities/work-type'
import {
  useGetUnitsQuery,
  useCreateUnitMutation,
  useUpdateUnitMutation,
  useDeleteUnitMutation,
  Unit,
} from '@/entities/unit'
import {
  useGetForemenQuery,
  useCreateForemanMutation,
  useUpdateForemanMutation,
  useDeleteForemanMutation,
  Foreman,
} from '@/entities/foreman'
import { ReferenceTable } from '@/widgets/reference-table/ReferenceTable'
import { Button } from '@/shared/ui'

export function ReferencesPage() {
  const navigate = useNavigate()

  const { data: workTypes = [], isLoading: wtLoading } = useGetWorkTypesQuery()
  const [createWorkType] = useCreateWorkTypeMutation()
  const [updateWorkType] = useUpdateWorkTypeMutation()
  const [deleteWorkType] = useDeleteWorkTypeMutation()

  const { data: units = [], isLoading: unitsLoading } = useGetUnitsQuery()
  const [createUnit] = useCreateUnitMutation()
  const [updateUnit] = useUpdateUnitMutation()
  const [deleteUnit] = useDeleteUnitMutation()

  const { data: foremen = [], isLoading: foremenLoading } = useGetForemenQuery()
  const [createForeman] = useCreateForemanMutation()
  const [updateForeman] = useUpdateForemanMutation()
  const [deleteForeman] = useDeleteForemanMutation()

  return (
      <div className="min-h-screen bg-ink-50">
        <header className="border-b-2 border-ink-800 bg-ink-900">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="font-mono text-lg font-medium text-amber-300 tracking-wider uppercase">
                Справочники
              </h1>
              <p className="font-mono text-xs text-ink-400 mt-0.5">Управление данными</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/')} className="text-ink-400">
              ← Журнал
            </Button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ReferenceTable<WorkType & Record<string, unknown>>
              title="Виды работ"
              items={workTypes.map((wt) => ({ ...wt } as WorkType & Record<string, unknown>))}
              columns={[{ key: 'name', label: 'Наименование' }]}
              nameField="name"
              namePlaceholder="Кладка перегородок"
              isLoading={wtLoading}
              onCreate={(name) => createWorkType({ name }).unwrap()}
              onUpdate={(id, name) => updateWorkType({ id, name }).unwrap()}
              onDelete={(id) => deleteWorkType(id).unwrap()}
          />

          <ReferenceTable<Unit & Record<string, unknown>>
              title="Единицы измерения"
              items={units.map((u) => ({ ...u } as Unit & Record<string, unknown>))}
              columns={[{ key: 'name', label: 'Обозначение' }]}
              nameField="name"
              namePlaceholder="м³"
              isLoading={unitsLoading}
              onCreate={(name) => createUnit({ name }).unwrap()}
              onUpdate={(id, name) => updateUnit({ id, name }).unwrap()}
              onDelete={(id) => deleteUnit(id).unwrap()}
          />

          <div className="lg:col-span-2">
            <ReferenceTable<Foreman & Record<string, unknown>>
                title="Бригадиры"
                items={foremen.map((f) => ({ ...f } as Foreman & Record<string, unknown>))}
                columns={[{ key: 'fullName', label: 'ФИО' }]}
                nameField="fullName"
                namePlaceholder="Иванов Иван Иванович"
                isLoading={foremenLoading}
                onCreate={(fullName) => createForeman({ fullName }).unwrap()}
                onUpdate={(id, fullName) => updateForeman({ id, fullName }).unwrap()}
                onDelete={(id) => deleteForeman(id).unwrap()}
            />
          </div>
        </main>
      </div>
  )
}