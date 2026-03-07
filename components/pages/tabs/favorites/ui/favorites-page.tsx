import {
  GetPostsQuery,
  useGetFavouritePostsQuery,
} from '@shared/api/graphql/generated'
import { PostsList } from '@widgets/posts-list/ui/posts-list'
import { useState } from 'react'

export const FavoritesPage = () => {
  const [posts, setPosts] = useState<GetPostsQuery['posts']['data']>(
    [],
  )
  const [cursor, setCursor] = useState<string | null>(null)
  const queryResult = useGetFavouritePostsQuery({
    variables: { limit: 10, afterCursor: cursor },
  })
  const {
    data,
    // refetch
  } = queryResult

  // useFocusEffect(
  //   useCallback(() => {
  //     refetch()
  //     console.log(data?.favouritePosts.data)
  //   }, [refetch, data]),
  // )

  return (
    <PostsList
      nextCursor={data?.favouritePosts.pageInfo?.afterCursor}
      data={data?.favouritePosts.data}
      queryResult={queryResult}
      setPosts={setPosts}
      posts={posts}
      cursor={cursor}
      setCursor={setCursor}
      isUpdate={true}
    />
  )
}
