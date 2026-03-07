import { Post } from '@entities/post/ui/post'
import {
  GetFavouritePostsQueryHookResult,
  GetMyPostsQueryHookResult,
  GetPostsQuery,
  GetPostsQueryHookResult,
  PostFilterType,
} from '@shared/api/graphql/generated'
import { FC, useEffect } from 'react'
import { FlatList } from 'react-native'

type PostsListProps = {
  nextCursor: string | null | undefined
  data: GetPostsQuery['posts']['data']
  queryResult:
    | GetPostsQueryHookResult
    | GetFavouritePostsQueryHookResult
    | GetMyPostsQueryHookResult
  posts: GetPostsQuery['posts']['data']
  cursor: string | null
  setCursor: React.Dispatch<React.SetStateAction<string | null>>
  setPosts: React.Dispatch<
    React.SetStateAction<GetPostsQuery['posts']['data']>
  >
  type?: PostFilterType
}

export const PostsList: FC<PostsListProps> = ({
  nextCursor,
  data,
  setPosts,
  type,
  posts,
  queryResult,
  cursor,
  setCursor,
}) => {
  const { refetch } = queryResult
  console.log(data)
  useEffect(() => {
    if (data) {
      if (!cursor) {
        setPosts(data)
      } else {
        setPosts((prev) => [
          ...(Array.isArray(prev) ? prev : []),
          ...(data || []),
        ])
      }
    }
  }, [data, cursor, setPosts])

  const loadNextPage = () => {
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
