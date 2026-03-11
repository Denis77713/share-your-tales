import {
  ApolloClient,
  HttpLink,
  InMemoryCache,
} from '@apollo/client/core'

export const baseApi = (httpLink: HttpLink) =>
  new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
  })
