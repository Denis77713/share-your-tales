import { PostsList } from '@features/posts-list/ui/posts-list'
import {
  GetPostsQuery,
  useGetMyPostsQuery,
} from '@shared/api/graphql/generated'
import { useState } from 'react'

export const MyPosts = () => {
  const [posts, setPosts] = useState<GetPostsQuery['posts']['data']>(
    [],
  )
  const [cursor, setCursor] = useState<string | null>(null)
  const queryResult = useGetMyPostsQuery({
    variables: { limit: 10, afterCursor: cursor },
  })
  const { data } = queryResult

  return (
    <PostsList
      nextCursor={data?.myPosts.pageInfo?.afterCursor}
      data={data?.myPosts.data}
      queryResult={queryResult}
      setPosts={setPosts}
      posts={posts}
      cursor={cursor}
      setCursor={setCursor}
      text={`You haven't posted any posts yet`}
    />
  )
}
