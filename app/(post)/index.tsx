import { useGetPostQuery } from '@shared/api/graphql/generated'
import { useLocalSearchParams } from 'expo-router'
import { Text } from 'react-native'

const Index = () => {
  const { id } = useLocalSearchParams()
  const { data } = useGetPostQuery({
    variables: { id: id as string },
  })

  return <Text>123123</Text>
}

export default Index
