import {
  PostFilterType,
  useGetPostsQuery,
} from '@shared/api/graphql/generated'
import { useState } from 'react'
import { FlatList, Text, View } from 'react-native'

const Main = () => {
  const type = PostFilterType.New
  const [allPosts, setAllPosts] = useState<any[]>([])
  const [cursor, setCursor] = useState<string | null>(null)

  const { loading, data, refetch } = useGetPostsQuery({
    variables: { type, limit: 10, afterCursor: cursor },
    onCompleted: (newData) => {
      if (!cursor) {
        setAllPosts(newData?.posts?.data || [])
      } else {
        setAllPosts((prev) => [
          ...prev,
          ...(newData?.posts?.data || []),
        ])
      }
    },
  })

  if (loading && !allPosts.length) return <Text>Loading...</Text>

  const loadNextPage = () => {
    const nextCursor = data?.posts.pageInfo?.afterCursor
    if (nextCursor) {
      setCursor(nextCursor)
      refetch({ type, limit: 10, afterCursor: nextCursor })
    }
  }

  return (
    <>
      <FlatList
        data={allPosts}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 16,
              borderBottomWidth: 1,
              paddingVertical: 240,
            }}
          >
            <Text>{item.title}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
        onEndReached={loadNextPage}
        onEndReachedThreshold={0.3}
        showsVerticalScrollIndicator={false}
      />
    </>
  )
}

export default Main
