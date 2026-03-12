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
              keyArgs: ['type'],
              merge(existing, incoming, { args }) {
                if (!existing) return incoming

                console.log('🔄 Merge:', {
                  existing: existing.data?.length,
                  incoming: incoming.data?.length,
                })

                return {
                  ...incoming,
                  data: [...existing.data, ...incoming.data],
                }
              },
            },
            favouritePosts: {
              keyArgs: false,
              merge(existing, incoming) {
                if (!existing) return incoming
                return {
                  ...incoming,
                  data: [...existing.data, ...incoming.data],
                }
              },
            },
            myPosts: {
              keyArgs: false,
              merge(existing, incoming) {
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
