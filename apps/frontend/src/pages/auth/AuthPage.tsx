import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { Input, Button } from '@/shared/ui'
import { useLoginMutation } from '@/entities/auth'

const schema = z.object({
  email: z.string().email('Некорректный email'),
  password: z.string().min(6, 'Минимум 6 символов'),
})

type FormValues = z.infer<typeof schema>

export function AuthPage() {
  const navigate = useNavigate()
  const [login, { isLoading, error }] = useLoginMutation()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    await login(values).unwrap()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-ink-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <h1 className="font-mono text-2xl font-medium text-amber-300 uppercase tracking-wider">
            Журнал работ
          </h1>
          <p className="font-mono text-xs text-ink-400 mt-1">Войдите в систему</p>
        </div>

        <div className="bg-ink-800 border-2 border-ink-600 p-6 shadow-[6px_6px_0px_0px_rgba(251,191,36,0.3)]">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              className="bg-ink-700 border-ink-600 text-ink-50 focus:border-amber-400"
              {...register('email')}
            />
            <Input
              label="Пароль"
              type="password"
              autoComplete="current-password"
              error={errors.password?.message}
              className="bg-ink-700 border-ink-600 text-ink-50 focus:border-amber-400"
              {...register('password')}
            />

            {error && (
              <p className="font-mono text-xs text-rust-400">
                Неверный email или пароль
              </p>
            )}

            <Button type="submit" variant="secondary" loading={isLoading} className="mt-2 w-full justify-center">
              Войти
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
