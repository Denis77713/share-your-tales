import {
  ApolloClient,
  HttpLink,
  InMemoryCache,
} from '@apollo/client/core'

export const baseApi = (httpLink: HttpLink) =>
  new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache({
      typePolicies: {
        Query: {
          fields: {
            posts: {
              keyArgs: ['type', 'limit'],
              merge(existing, incoming, { args }) {
                if (!existing) return incoming
                return {
                  ...incoming,
                  data: [...existing.data, ...incoming.data],
                }
              },
            },
          },
        },
      },
    }),
  })
