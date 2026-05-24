import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react'
import { RootState } from '@/app/store'
import { authActions } from '@/entities/auth/model/authSlice'
import { toastActions } from '@/shared/ui/toast'

const rawBaseQuery = fetchBaseQuery({
  baseUrl: '/api',
  prepareHeaders: (headers, { getState, endpoint }) => {
    if (endpoint === 'refresh') return headers
    const token = (getState() as RootState).auth.accessToken
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return headers
  },
})

/** Разворачивает обёртку { data, statusCode } → data */
async function unwrappedQuery(
  args: string | FetchArgs,
  api: Parameters<BaseQueryFn>[1],
  extraOptions: Parameters<BaseQueryFn>[2],
) {
  const result = await rawBaseQuery(args, api, extraOptions)

  if (result.data !== undefined) {
    const wrapped = result.data as { data: unknown; statusCode: number }
    if (wrapped && typeof wrapped === 'object' && 'data' in wrapped) {
      return { ...result, data: wrapped.data }
    }
  }

  return result
}

/** Извлекает человекочитаемое сообщение из ответа бэкенда */
function extractErrorMessage(error: FetchBaseQueryError): string {
  if (error.status === 'FETCH_ERROR') return 'Нет соединения с сервером'
  if (typeof error.status === 'number') {
    const data = error.data as { message?: string | string[] } | undefined
    const msg = data?.message
    if (Array.isArray(msg)) return msg.join(', ')
    if (typeof msg === 'string') return msg
    if (error.status === 403) return 'Недостаточно прав'
    if (error.status === 404) return 'Запись не найдена'
    if (error.status === 409) return 'Такая запись уже существует'
    if (error.status >= 500) return 'Ошибка сервера'
  }
  return 'Произошла ошибка'
}

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await unwrappedQuery(args, api, extraOptions)

  if (result.error?.status === 401) {
    const refreshToken = (api.getState() as RootState).auth.refreshToken

    if (!refreshToken) {
      api.dispatch(authActions.logout())
      return result
    }

    const refreshResult = await unwrappedQuery(
      { url: '/auth/refresh', method: 'POST', body: { refreshToken } },
      api,
      extraOptions,
    )

    if (refreshResult.data) {
      const tokens = refreshResult.data as { accessToken: string; refreshToken: string }
      api.dispatch(authActions.setTokens(tokens))
      result = await unwrappedQuery(args, api, extraOptions)
    } else {
      api.dispatch(authActions.logout())
    }
  }

  // Показываем toast для всех ошибок кроме 401 (он обрабатывается выше)
  if (result.error && result.error.status !== 401) {
    const message = extractErrorMessage(result.error)
    api.dispatch(toastActions.addToast({ message, type: 'error' }))
  }

  return result
}
