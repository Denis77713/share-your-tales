import { PostsList } from '@features/posts-list/ui/posts-list'
import { useGetFavouritePostsQuery } from '@shared/api/graphql/generated'

export const Favorites = () => {
  const queryResult = useGetFavouritePostsQuery({
    variables: { limit: 10 },
  })
  const { data } = queryResult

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
