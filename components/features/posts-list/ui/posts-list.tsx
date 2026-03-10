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
import { useFocusEffect } from 'expo-router'
import { FC, useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, RefreshControl } from 'react-native'

type PostsListProps = {
  isUpdate?: boolean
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
  text?: string
}

export const PostsList: FC<PostsListProps> = ({
  isUpdate,
  nextCursor,
  data,
  setPosts,
  type,
  posts,
  queryResult,
  cursor,
  setCursor,
  text,
}) => {
  const { refetch, loading } = queryResult
  const [isUnlike, setIsUnlike] = useState(false)
  const ref = useRef<FlatList>(null)
  useScrollToTop(ref)
  const [refreshing, setRefreshing] = useState(false)
  const { theme } = useAppTheme()

  useEffect(() => {
    if (data && !isUnlike) {
      if (!cursor) {
        setPosts(data)
      } else {
        setPosts((prev) => [
          ...(Array.isArray(prev) ? prev : []),
          ...(data || []),
        ])
      }
    }
  }, [data, cursor, setPosts, isUnlike])

  useFocusEffect(
    useCallback(() => {
      if (isUnlike) {
        refetch()
        setPosts(data)
      }
    }, [refetch, data]),
  )
  const onRefresh = useCallback(() => {
    setRefreshing(true)
    refetch().finally(() => setRefreshing(false))
  }, [refetch])

  const loadNextPage = () => {
    if (nextCursor) {
      setCursor(nextCursor)
      refetch({ type, limit: 10, afterCursor: nextCursor })
    }
  }

  if (loading && (!posts || posts.length === 0)) {
    return (
      <FlatList
        data={[1, 2, 3, 4, 5]}
        renderItem={() => <PostSkeleton />}
        keyExtractor={(item) => item.toString()}
        showsVerticalScrollIndicator={false}
      />
    )
  }
  const renderFooter = () => {
    if (nextCursor) {
      return (
        <>
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
        </>
      )
    }
  }
  if (posts && posts.length === 0 && text)
    return <NoContent text={text} />
  return (
    <>
      <FlatList
        ref={ref}
        data={posts}
        renderItem={({ item }) => (
          <Post
            post={item}
            isUpdate={isUpdate}
            setPosts={setPosts}
            setIsUnlike={setIsUnlike}
          />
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
        ListFooterComponent={renderFooter}
      />
    </>
  )
}
