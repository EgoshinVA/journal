import { api } from '@/shared/api'
import { authActions } from '../model/authSlice'

interface LoginRequest {
  email: string
  password: string
}

interface AuthUser {
  id: number
  email: string
  fullName: string
  role: string
}

// Бэкенд возвращает { accessToken, refreshToken, user } — после unwrap обёртки
interface LoginResponse {
  accessToken: string
  refreshToken: string
  user: AuthUser
}

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      async onQueryStarted(_args, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled
        dispatch(authActions.setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken }))
        dispatch(authActions.setUser(data.user))
      },
    }),

    getMe: builder.query<AuthUser, void>({
      query: () => '/auth/me',
      async onQueryStarted(_args, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled
        dispatch(authActions.setUser(data))
      },
    }),

    logout: builder.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      async onQueryStarted(_args, { dispatch, queryFulfilled }) {
        await queryFulfilled
        dispatch(authActions.logout())
      },
    }),
  }),
})

export const { useLoginMutation, useGetMeQuery, useLogoutMutation } = authApi
