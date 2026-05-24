import { api } from '@/shared/api'

export interface Unit {
  id: number
  name: string
}

export const unitApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getUnits: builder.query<Unit[], void>({
      query: () => '/units',
      providesTags: ['Unit'],
    }),
    createUnit: builder.mutation<Unit, { name: string }>({
      query: (body) => ({ url: '/units', method: 'POST', body }),
      invalidatesTags: ['Unit'],
    }),
    updateUnit: builder.mutation<Unit, { id: number; name: string }>({
      query: ({ id, ...body }) => ({ url: `/units/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Unit'],
    }),
    deleteUnit: builder.mutation<void, number>({
      query: (id) => ({ url: `/units/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Unit'],
    }),
  }),
})

export const {
  useGetUnitsQuery,
  useCreateUnitMutation,
  useUpdateUnitMutation,
  useDeleteUnitMutation,
} = unitApi
