import { api } from '@/shared/api'

export interface WorkType {
  id: number
  name: string
}

export const workTypeApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getWorkTypes: builder.query<WorkType[], void>({
      query: () => '/work-types',
      providesTags: ['WorkType'],
    }),
    createWorkType: builder.mutation<WorkType, { name: string }>({
      query: (body) => ({ url: '/work-types', method: 'POST', body }),
      invalidatesTags: ['WorkType'],
    }),
    updateWorkType: builder.mutation<WorkType, { id: number; name: string }>({
      query: ({ id, ...body }) => ({ url: `/work-types/${id}`, method: 'PUT', body }),
      invalidatesTags: ['WorkType'],
    }),
    deleteWorkType: builder.mutation<void, number>({
      query: (id) => ({ url: `/work-types/${id}`, method: 'DELETE' }),
      invalidatesTags: ['WorkType'],
    }),
  }),
})

export const {
  useGetWorkTypesQuery,
  useCreateWorkTypeMutation,
  useUpdateWorkTypeMutation,
  useDeleteWorkTypeMutation,
} = workTypeApi
