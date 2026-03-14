import { PostPage } from '@pages/post/post/ui/post-page'
import { useLocalSearchParams } from 'expo-router'
import { Text } from 'react-native'

export default function Post() {
  const { post } = useLocalSearchParams()
  return (
    <>
      <Text>22222</Text>
      <PostPage post={post} />
    </>
  )
}
