import { createApi } from "../../../node_modules/@reduxjs/toolkit/src/query/core/index";

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: async () => ({ data: null }),
  endpoints: () => ({}),
});
