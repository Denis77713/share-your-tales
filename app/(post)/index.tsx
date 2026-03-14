import { useGetPostQuery } from '@shared/api/graphql/generated'
import { useLocalSearchParams } from 'expo-router'
import { Text } from 'react-native'

const Index = () => {
  const { id } = useLocalSearchParams()
  const { data } = useGetPostQuery({
    variables: { id: id as string },
  })

  // if (!data?.post) return <Text>123123</Text>
  // return <Post post={data.post} isUpdate />
  return <Text>123123</Text>
}

export default Index
