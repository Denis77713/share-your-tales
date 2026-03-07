import { Post } from '@entities/post/ui/post'
import {
  GetPostsQuery,
  GetPostsQueryHookResult,
  PostFilterType,
} from '@shared/api/graphql/generated'
import { FC, useEffect } from 'react'
import { FlatList } from 'react-native'

type PostsListProps = {
  queryResult: GetPostsQueryHookResult
  posts: GetPostsQuery['posts']['data']
  cursor: string | null
  setCursor: React.Dispatch<React.SetStateAction<string | null>>
  setPosts: React.Dispatch<
    React.SetStateAction<GetPostsQuery['posts']['data']>
  >
  type?: PostFilterType
}

export const PostsList: FC<PostsListProps> = ({
  setPosts,
  type,
  posts,
  queryResult,
  cursor,
  setCursor,
}) => {
  const { data, refetch } = queryResult
  useEffect(() => {
    if (data?.posts?.data) {
      if (!cursor) {
        setPosts(data.posts.data)
      } else {
        setPosts((prev) => [
          ...(Array.isArray(prev) ? prev : []),
          ...(data.posts?.data || []),
        ])
      }
    }
  }, [data, cursor, setPosts])

  const loadNextPage = () => {
    const nextCursor = data?.posts.pageInfo?.afterCursor
    if (nextCursor) {
      setCursor(nextCursor)
      refetch({ type, limit: 10, afterCursor: nextCursor })
    }
  }
  return (
    <FlatList
      data={posts}
      renderItem={({ item }) => <Post post={item} />}
      keyExtractor={(item) => item.id}
      onEndReached={loadNextPage}
      onEndReachedThreshold={0.3}
      showsVerticalScrollIndicator={false}
    />
  )
}
