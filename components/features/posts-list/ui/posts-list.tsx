import { useApolloClient } from '@apollo/client'
import { Post } from '@entities/post/ui/post'
import { useScrollToTop } from '@react-navigation/native'
import {
  GetFavouritePostsQueryHookResult,
  GetMyPostsQueryHookResult,
  GetPostsQuery,
  GetPostsQueryHookResult,
  PostFilterType,
  useDeletePostMutation,
} from '@shared/api/graphql/generated'
import { useAppTheme, useTheme } from '@shared/hooks'
import { NoContent } from '@shared/ui'
import { PostSkeleton } from '@shared/ui/post-skeleton/post-skeleton'
import { SwappableCard } from '@shared/ui/swipeable/swappable'
import { FC, useCallback, useRef, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { getStyles } from './posts-list.style'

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
  isDelete?: boolean
}

export const PostsList: FC<PostsListProps> = ({
  isUpdate,
  nextCursor,
  data,
  queryResult,
  type,
  text,
  isDelete = false,
}) => {
  const { fetchMore, loading, refetch } = queryResult
  const ref = useRef<FlatList>(null)
  useScrollToTop(ref)
  const [refreshing, setRefreshing] = useState(false)
  const { theme } = useAppTheme()
  const [deletePost] = useDeletePostMutation()
  const styles = useTheme(getStyles)
  const client = useApolloClient()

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

  const handleDelete = async (id: string) => {
    try {
      const res = await deletePost({
        variables: { id },
      })

      if (res.data?.postDelete?.ok) {
        client.cache.modify({
          id: 'ROOT_QUERY',
          fields: {
            myPosts(existingData = { data: [] }, { readField }) {
              return {
                ...existingData,
                data: existingData.data.filter(
                  (item: any) => readField('id', item) !== id,
                ),
              }
            },
          },
        })
      }
      console.log(res)
    } catch (e) {
      console.log(e)
    }
  }
  return (
    <FlatList
      ref={ref}
      data={posts}
      renderItem={({ item }) =>
        isDelete ? (
          <SwappableCard onDelete={() => handleDelete(item.id)}>
            <Post post={item} isUpdate={isUpdate} />
          </SwappableCard>
        ) : (
          <View style={styles.mb}>
            <Post post={item} isUpdate={isUpdate} />
          </View>
        )
      }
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
