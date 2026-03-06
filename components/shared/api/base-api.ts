import { ApolloClient, InMemoryCache } from '@apollo/client/core'
import { HttpLink } from '@apollo/client/link/http'

const httpLink = new HttpLink({
  uri: 'https://internship-social-media.purrweb.net/graphql',
})

export const baseApi = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
})
