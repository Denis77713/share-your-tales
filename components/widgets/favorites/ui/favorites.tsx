import { PostsList } from '@features/posts-list/ui/posts-list'
import { useFocusEffect } from '@react-navigation/native'
import { useGetFavouritePostsQuery } from '@shared/api/graphql/generated'
import { useCallback } from 'react'

export const Favorites = () => {
  const queryResult = useGetFavouritePostsQuery({
    variables: { limit: 10 },
    fetchPolicy: 'cache-and-network',
  })

  const { data, refetch } = queryResult

  useFocusEffect(
    useCallback(() => {
      refetch()
    }, [refetch]),
  )
  return (
    <>
      <PostsList
        nextCursor={data?.favouritePosts.pageInfo?.afterCursor}
        data={data?.favouritePosts.data}
        queryResult={queryResult}
        text={`You haven't added anything to your favorites yet`}
      />
    </>
  )
}
