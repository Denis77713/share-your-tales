import { Post } from '@entities/post/ui/post'
import { useScrollToTop } from '@react-navigation/native'
import {
  GetFavouritePostsQueryHookResult,
  GetMyPostsQueryHookResult,
  GetPostsQuery,
  GetPostsQueryHookResult,
  PostFilterType,
} from '@shared/api/graphql/generated'
import { useAppTheme } from '@shared/hooks'
import { NoContent } from '@shared/ui'
import { PostSkeleton } from '@shared/ui/post-skeleton/post-skeleton'
import { FC, useCallback, useRef, useState } from 'react'
import { FlatList, RefreshControl } from 'react-native'

type PostsListProps = {
  isUpdate?: boolean
  nextCursor: string | null | undefined
  data: GetPostsQuery['posts']['data']
  queryResult:
    | GetPostsQueryHookResult
    | GetFavouritePostsQueryHookResult
    | GetMyPostsQueryHookResult
  type?: PostFilterType
  text?: string
}

export const PostsList: FC<PostsListProps> = ({
  isUpdate,
  nextCursor,
  data,
  queryResult,
  type,
  text,
}) => {
  const { fetchMore, loading, refetch } = queryResult
  const ref = useRef<FlatList>(null)
  useScrollToTop(ref)
  const [refreshing, setRefreshing] = useState(false)
  const { theme } = useAppTheme()

  const posts = data || []

  const onRefresh = useCallback(() => {
    setRefreshing(true)
    refetch({ type, limit: 10 }).finally(() => setRefreshing(false))
  }, [refetch, type])

  const loadNextPage = () => {
    if (nextCursor && !loading) {
      fetchMore({
        variables: {
          type,
          limit: 10,
          afterCursor: nextCursor,
        },
      })
    }
  }

  if (posts.length === 0 && text) return <NoContent text={text} />
  const hasMore = Boolean(nextCursor) && !loading
  return (
    <FlatList
      ref={ref}
      data={posts}
      renderItem={({ item }) => (
        <Post post={item} isUpdate={isUpdate} />
      )}
      keyExtractor={(item) => item.id}
      onEndReached={loadNextPage}
      onEndReachedThreshold={0.3}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[theme.icon.iconAccent]}
          tintColor={theme.icon.iconAccent}
          progressBackgroundColor={theme.background.bgPrimary}
        />
      }
      ListFooterComponent={
        hasMore ? (
          <>
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
          </>
        ) : null
      }
    />
  )
}
