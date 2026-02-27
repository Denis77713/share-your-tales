import { createApi } from '@reduxjs/toolkit/query/react'

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: async () => ({ data: null }),
  endpoints: () => ({}),
})
