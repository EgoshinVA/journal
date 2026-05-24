import { api } from '@/shared/api'
import { PaginatedResponse } from '@/shared/types'
import {
  JournalEntry,
  JournalEntryFilters,
  CreateJournalEntryDto,
  UpdateJournalEntryDto,
} from '../model/types'

export const journalEntryApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getJournalEntries: builder.query<PaginatedResponse<JournalEntry>, JournalEntryFilters>({
      query: (params) => ({ url: '/journal-entries', params }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'JournalEntry' as const, id })),
              { type: 'JournalEntry', id: 'LIST' },
            ]
          : [{ type: 'JournalEntry', id: 'LIST' }],
    }),
    getJournalEntry: builder.query<JournalEntry, number>({
      query: (id) => `/journal-entries/${id}`,
      providesTags: (_result, _err, id) => [{ type: 'JournalEntry', id }],
    }),
    createJournalEntry: builder.mutation<JournalEntry, CreateJournalEntryDto>({
      query: (body) => ({ url: '/journal-entries', method: 'POST', body }),
      invalidatesTags: [{ type: 'JournalEntry', id: 'LIST' }],
    }),
    updateJournalEntry: builder.mutation<JournalEntry, { id: number; body: UpdateJournalEntryDto }>({
      query: ({ id, body }) => ({ url: `/journal-entries/${id}`, method: 'PATCH', body }),
      invalidatesTags: (_result, _err, { id }) => [{ type: 'JournalEntry', id }],
    }),
    deleteJournalEntry: builder.mutation<void, number>({
      query: (id) => ({ url: `/journal-entries/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'JournalEntry', id: 'LIST' }],
    }),
  }),
})

export const {
  useGetJournalEntriesQuery,
  useGetJournalEntryQuery,
  useCreateJournalEntryMutation,
  useUpdateJournalEntryMutation,
  useDeleteJournalEntryMutation,
} = journalEntryApi
