import { PostsList } from '@features/posts-list/ui/posts-list'
import {
  GetPostsQuery,
  PostFilterType,
  useGetPostsQuery,
} from '@shared/api/graphql/generated'
import { UpdateToken } from '@shared/hooks/update-token'
import { useState } from 'react'

export const Main = () => {
  const type = PostFilterType.New
  const [posts, setPosts] = useState<GetPostsQuery['posts']['data']>(
    [],
  )
  const [cursor, setCursor] = useState<string | null>(null)
  const queryResult = useGetPostsQuery({
    variables: { type, limit: 10, afterCursor: cursor },
  })
  const { data, error, refetch } = queryResult
  if (error) {
    UpdateToken()
    refetch()
  }
  return (
    <PostsList
      nextCursor={data?.posts.pageInfo?.afterCursor}
      data={data?.posts.data}
      queryResult={queryResult}
      setPosts={setPosts}
      type={type}
      posts={posts}
      cursor={cursor}
      setCursor={setCursor}
    />
  )
}
