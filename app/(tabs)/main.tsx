import {
  PostFilterType,
  useGetPostsQuery,
} from '@shared/api/graphql/generated'
import { Button } from '@shared/ui'
import { useState } from 'react'
import { FlatList, Text, View } from 'react-native'

const Main = () => {
  const [type, setType] = useState<PostFilterType>(PostFilterType.New)
  const { loading, data, fetchMore, refetch, error } =
    useGetPostsQuery({
      variables: {
        type,
        limit: 10,
      },
      notifyOnNetworkStatusChange: true,
    })

  if (loading) return <Text>Loading...</Text>
  console.log(data)
  return (
    <>
      <FlatList
        data={data?.posts.data}
        renderItem={({ item, index }) => (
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
      />
      <Button
        text="fetch"
        onPress={() => {
          fetchMore({
            variables: {
              type,
              limit: 10,
              afterCursor: data?.posts.pageInfo?.afterCursor,
            },
          })
        }}
      />
    </>
  )
}

export default Main
