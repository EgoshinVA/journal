import { api } from '@/shared/api'

export interface Foreman {
  id: number
  fullName: string
}

export const foremanApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getForemen: builder.query<Foreman[], void>({
      query: () => '/foremen',
      providesTags: ['Foreman'],
    }),
    createForeman: builder.mutation<Foreman, { fullName: string }>({
      query: (body) => ({ url: '/foremen', method: 'POST', body }),
      invalidatesTags: ['Foreman'],
    }),
    updateForeman: builder.mutation<Foreman, { id: number; fullName: string }>({
      query: ({ id, ...body }) => ({ url: `/foremen/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Foreman'],
    }),
    deleteForeman: builder.mutation<void, number>({
      query: (id) => ({ url: `/foremen/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Foreman'],
    }),
  }),
})

export const {
  useGetForemenQuery,
  useCreateForemanMutation,
  useUpdateForemanMutation,
  useDeleteForemanMutation,
} = foremanApi
